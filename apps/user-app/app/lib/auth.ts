import db from "@repo/db/client";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { decode as defaultDecode, encode as defaultEncode } from "next-auth/jwt";

export const MIN_PASSWORD_LENGTH = 6;
export const isValidPhone = (phone: string) => /^[6-9]\d{9}$/.test(phone);

export const authOptions = {
    session: {
        strategy: "jwt" as const,
    },
    jwt: {
        encode: (params: any) => defaultEncode(params),
        decode: async (params: any) => {
            try {
                return await defaultDecode(params);
            } catch (e) {
                return null;
            }
        }
    },
    providers: [
      CredentialsProvider({
          name: 'Credentials',
          credentials: {
            phone: { label: "Phone number", type: "text", placeholder: "1231231231", required: true },
            password: { label: "Password", type: "password", required: true },
            mode: { label: "Mode", type: "text" },
            name: { label: "Name", type: "text" }
          },
          async authorize(credentials: any) {
            const phone = String(credentials?.phone || "").trim();
            const password = String(credentials?.password || "");
            const name = String(credentials?.name || "").trim();
            if (!phone || !password) {
                return null;
            }

            const existingUser = await db.user.findFirst({
                where: {
                    number: phone
                }
            });

            if (existingUser) {
                const passwordValidation = await bcrypt.compare(password, existingUser.password);
                if (passwordValidation) {
                    return {
                        id: existingUser.id.toString(),
                        name: existingUser.name,
                        email: existingUser.number
                    }
                }
                return null;
            }

            // A new account is created only from the Create Account tab, never by a mistyped login
            if (credentials?.mode !== "signup" || !name || !isValidPhone(phone) || password.length < MIN_PASSWORD_LENGTH) {
                return null;
            }

            try {
                const user = await db.user.create({
                    data: {
                        number: phone,
                        name,
                        password: await bcrypt.hash(password, 10),
                        Balance: {
                            create: {
                                amount: 0,
                                locked: 0
                            }
                        }
                    }
                });

                return {
                    id: user.id.toString(),
                    name: user.name,
                    email: user.number
                }
            } catch(e) {
                console.error(e);
            }

            return null
          },
        })
    ],
    pages: {
        signIn: '/signin',
    },
    secret: process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET,
    callbacks: {
        async jwt({ token, user }: any) {
            if (user) {
                token.id = user.id;
            }

            return token;
        },
        async session({ session, token }: any) {
            if (session.user) {
                session.user.id = token.id ?? token.sub;
            }

            return session;
        }
    }
  }
  