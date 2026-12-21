"use client"
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { Select } from "@repo/ui/select";
import { useState } from "react";
import { TextInput } from "@repo/ui/textinput";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { createOnRampTransaction } from "../app/lib/actions/createOnRamptxn";
import { SUPPORTED_BANKS } from "../app/lib/banks";

export const AddMoney = () => {
    const router = useRouter();
    const [provider, setProvider] = useState(SUPPORTED_BANKS[0] || "HDFC Bank");
    const [value, setValue] = useState(0);
    const [loading, setLoading] = useState(false);

    return <Card title="Add Money">
    <div className="w-full">
        <TextInput label={"Amount"} placeholder={"Amount in ₹"} onChange={(val) => {
            setValue(Number(val))
        }} />
        <div className="mb-2 pt-5 text-left text-xs font-bold uppercase tracking-[0.18em] text-ink-500">
            Bank
        </div>
        <Select onSelect={(val) => {
            setProvider(val);
        }} options={SUPPORTED_BANKS.map(name => ({
            key: name,
            value: name
        }))} />
        <div className="pt-6">
            <Button onClick={async () => {
                if (!value || value <= 0) {
                    toast.error("Enter an amount greater than 0");
                    return;
                }
                setLoading(true);
                toast.info(`Redirecting to ${provider} NetBanking...`);
                try {
                    const res = await createOnRampTransaction(provider, value);
                    if (res?.message !== "Done" || !res.token) {
                        toast.error("Couldn't initialize deposit. Please log in and retry.");
                        setLoading(false);
                        return;
                    }

                    router.push(`/bank/gateway?token=${res.token}&provider=${encodeURIComponent(provider)}&amount=${value}`);
                } catch (e) {
                    toast.error("Failed to connect to gateway. Please retry.");
                    setLoading(false);
                }
            }}>
            {loading ? "Redirecting to Bank..." : "Add Money"}
            </Button>
        </div>
    </div>
</Card>
}