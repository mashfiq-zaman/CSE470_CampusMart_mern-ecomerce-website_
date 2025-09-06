import { useDispatch, useSelector } from "react-redux";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useToast } from "../ui/use-toast";
import { deleteWishlistItem, fetchWishlistItems } from "@/store/shop/wishlist-slice";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { fetchProductDetails } from "@/store/shop/products-slice";
import { useEffect } from "react";
import { Trash2, ShoppingCart } from "lucide-react";

function ShoppingWishlist() {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { wishlistItems, isLoading } = useSelector((state) => state.shopWishlist);
    const { cartItems } = useSelector((state) => state.shopCart);
    const { toast } = useToast();

    function handleRemoveFromWishlist(productId) {
        dispatch(deleteWishlistItem({ userId: user?.id, productId })).then((data) => {
            if (data?.payload?.success) {
                toast({
                    title: "Product removed from wishlist",
                });
            }
        });
    }

    function handleAddToCart(productId, totalStock = 99) {
        let getCartItems = cartItems.items || [];

        if (getCartItems.length) {
            const indexOfCurrentItem = getCartItems.findIndex(
                (item) => item.productId === productId
            );
            if (indexOfCurrentItem > -1) {
                const getQuantity = getCartItems[indexOfCurrentItem].quantity;
                if (getQuantity + 1 > totalStock) {
                    toast({
                        title: `Only ${getQuantity} quantity can be added for this item`,
                        variant: "destructive",
                    });
                    return;
                }
            }
        }

        dispatch(
            addToCart({
                userId: user?.id,
                productId: productId,
                quantity: 1,
            })
        ).then((data) => {
            if (data?.payload?.success) {
                dispatch(fetchCartItems(user?.id));
                toast({
                    title: "Product added to cart",
                });
            }
        });
    }

    function handleProductClick(productId) {
        dispatch(fetchProductDetails(productId));
    }

    useEffect(() => {
        if (user?.id) {
            dispatch(fetchWishlistItems(user.id));
        }
    }, [dispatch, user?.id]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <div className="text-lg">Loading wishlist...</div>
            </div>
        );
    }

    if (!wishlistItems?.items || wishlistItems.items.length === 0) {
        return (
            <Card className="w-full max-w-md mx-auto mt-8">
                <CardHeader>
                    <CardTitle className="text-center">Your Wishlist is Empty</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="text-muted-foreground mb-4">
                        Save products you like by clicking the heart icon
                    </p>
                    <Button onClick={() => window.location.href = "/shop/listing"}>
                        Start Shopping
                    </Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold">My Wishlist</h1>
                <p className="text-muted-foreground">
                    {wishlistItems.items.length} saved item{wishlistItems.items.length !== 1 ? 's' : ''}
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {wishlistItems.items.map((item) => (
                    <Card key={item.productId} className="group hover:shadow-lg transition-shadow">
                        <div className="relative">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-[200px] object-cover rounded-t-lg cursor-pointer"
                                onClick={() => handleProductClick(item.productId)}
                            />
                            <Button
                                variant="destructive"
                                size="icon"
                                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() => handleRemoveFromWishlist(item.productId)}
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>

                        <CardContent className="p-4">
                            <h3
                                className="font-semibold mb-2 cursor-pointer hover:text-primary"
                                onClick={() => handleProductClick(item.productId)}
                            >
                                {item.title}
                            </h3>

                            <div className="flex justify-between items-center mb-3">
                                <div className="flex items-center gap-2">
                                    <span
                                        className={`${item.salePrice > 0 ? "line-through text-muted-foreground" : ""
                                            } font-semibold`}
                                    >
                                        ${item.price}
                                    </span>
                                    {item.salePrice > 0 && (
                                        <span className="font-semibold text-primary">
                                            ${item.salePrice}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <Button
                                onClick={() => handleAddToCart(item.productId)}
                                className="w-full"
                                size="sm"
                            >
                                <ShoppingCart className="h-4 w-4 mr-2" />
                                Add to Cart
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

export default ShoppingWishlist;