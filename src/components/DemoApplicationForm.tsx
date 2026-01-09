import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface DemoApplicationFormProps {
  title?: string;
}

const DemoApplicationForm = ({ title = "Demo Application Form" }: DemoApplicationFormProps) => {
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [income, setIncome] = useState("");
  const [purpose, setPurpose] = useState("");
  const [review, setReview] = useState(false);

  const resetForm = () => {
    setFullName("");
    setAddress("");
    setIncome("");
    setPurpose("");
    setReview(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReview(true);
  };

  return (
    <Card>
      <CardContent className="p-6 space-y-6">
        <div>
          <h3 className="text-xl font-bold text-foreground mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground">
            This is a guided demo form to help you understand what the actual government portal will ask you. It does not submit any real application.
          </p>
        </div>

        {!review && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name (as per Aadhaar)</Label>
              <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea id="address" value={address} onChange={(e) => setAddress(e.target.value)} required rows={3} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="income">Annual Income (₹)</Label>
              <Input id="income" type="number" min="0" step="1000" value={income} onChange={(e) => setIncome(e.target.value)} required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="purpose">Purpose of Certificate</Label>
              <Input id="purpose" placeholder="e.g., Scholarship, Government scheme, Bank loan" value={purpose} onChange={(e) => setPurpose(e.target.value)} required />
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <Button type="submit" className="rounded-xl">Review Details</Button>
              <Button type="button" variant="outline" onClick={resetForm} className="rounded-xl">Reset</Button>
            </div>
          </form>
        )}

        {review && (
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Review your entered details (demo):</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-secondary rounded-xl">
                  <p className="text-xs text-muted-foreground">Full Name</p>
                  <p className="font-medium text-foreground">{fullName || "-"}</p>
                </div>
                <div className="p-3 bg-secondary rounded-xl">
                  <p className="text-xs text-muted-foreground">Annual Income</p>
                  <p className="font-medium text-foreground">{income ? `₹${Number(income).toLocaleString("en-IN")}` : "-"}</p>
                </div>
                <div className="p-3 bg-secondary rounded-xl md:col-span-2">
                  <p className="text-xs text-muted-foreground">Address</p>
                  <p className="font-medium text-foreground whitespace-pre-line">{address || "-"}</p>
                </div>
                <div className="p-3 bg-secondary rounded-xl md:col-span-2">
                  <p className="text-xs text-muted-foreground">Purpose</p>
                  <p className="font-medium text-foreground">{purpose || "-"}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                In the actual government portal, after reviewing your details, you would proceed to submission and may be asked to pay a small fee and verify via OTP. This demo does not submit any data.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button type="button" onClick={() => setReview(false)} className="rounded-xl">Edit Details</Button>
                <Button type="button" variant="outline" onClick={resetForm} className="rounded-xl">Start Over</Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DemoApplicationForm;
