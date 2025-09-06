import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { capturePayment } from "@/store/shop/order-slice";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";

function MockPaymentPage() {
    const [searchParams] = useSearchParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [isProcessing, setIsProcessing] = useState(false);

    const orderId = searchParams.get("orderId");
    const paymentId = searchParams.get("paymentId");
    const payerId = searchParams.get("payerId");
    const total = searchParams.get("total");

    const handlePaymentSuccess = () => {
        setIsProcessing(true);

        dispatch(capturePayment({ orderId, paymentId, payerId })).then((data) => {
            if (data?.payload?.success) {
                toast({
                    title: "Payment successful! Order confirmed.",
                });
                navigate("/shop/payment-success");
            } else {
                toast({
                    title: "Payment failed!",
                    variant: "destructive",
                });
            }
            setIsProcessing(false);
        });
    };

    const handlePaymentCancel = () => {
        toast({
            title: "Payment cancelled",
            variant: "destructive",
        });
        navigate("/shop/checkout");
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle>Mock Payment Gateway</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="text-center">
                        <p className="text-lg font-semibold">Total Amount: ${total}</p>
                        <p className="text-sm text-muted-foreground">Order ID: {orderId}</p>
                    </div>

                    <div className="space-y-2">
                        <p className="text-sm text-center">
                            This is a simulated payment for testing purposes.
                        </p>
                        <p className="text-sm text-center text-muted-foreground">
                            Choose your payment outcome:
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <Button
                            onClick={handlePaymentSuccess}
                            className="flex-1 bg-green-600 hover:bg-green-700"
                            disabled={isProcessing}
                        >
                            {isProcessing ? "Processing..." : "✓ Pay Successfully"}
                        </Button>
                        <Button
                            onClick={handlePaymentCancel}
                            variant="destructive"
                            className="flex-1"
                            disabled={isProcessing}
                        >
                            ✗ Cancel Payment
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export default MockPaymentPage;