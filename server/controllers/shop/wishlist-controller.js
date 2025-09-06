const Wishlist = require("../../models/wishlist");
const Product = require("../../models/Product");

const addToWishlist = async (req, res) => {
    try {
        const { userId, productId } = req.body;

        if (!userId || !productId) {
            return res.status(400).json({
                success: false,
                message: "User ID and Product ID are required",
            });
        }

        let wishlist = await Wishlist.findOne({ userId });

        if (!wishlist) {
            wishlist = new Wishlist({ userId, items: [] });
        }

        const findCurrentProductIndex = wishlist.items.findIndex(
            (item) => item.productId.toString() === productId
        );

        if (findCurrentProductIndex === -1) {
            wishlist.items.push({ productId });
        } else {
            return res.status(400).json({
                success: false,
                message: "Product already in wishlist",
            });
        }

        await wishlist.save();
        res.status(200).json({
            success: true,
            data: wishlist,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error",
        });
    }
};

const fetchWishlistItems = async (req, res) => {
    try {
        const { userId } = req.params;

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User id is mandatory!",
            });
        }

        const wishlist = await Wishlist.findOne({ userId }).populate({
            path: "items.productId",
            select: "image title price salePrice",
        });

        if (!wishlist) {
            return res.status(404).json({
                success: false,
                message: "Wishlist not found!",
            });
        }

        const validItems = wishlist.items.filter(
            (productItem) => productItem.productId
        );

        if (validItems.length < wishlist.items.length) {
            wishlist.items = validItems;
            await wishlist.save();
        }

        const populateWishlistItems = validItems.map((item) => ({
            productId: item.productId._id,
            image: item.productId.image,
            title: item.productId.title,
            price: item.productId.price,
            salePrice: item.productId.salePrice,
            addedAt: item.addedAt,
        }));

        res.status(200).json({
            success: true,
            data: {
                ...wishlist._doc,
                items: populateWishlistItems,
            },
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error",
        });
    }
};

const deleteWishlistItem = async (req, res) => {
    try {
        const { userId, productId } = req.params;
        if (!userId || !productId) {
            return res.status(400).json({
                success: false,
                message: "User ID and product ID are required",
            });
        }

        const wishlist = await Wishlist.findOne({ userId });
        if (!wishlist) {
            return res.status(404).json({
                success: false,
                message: "Wishlist not found!",
            });
        }

        wishlist.items = wishlist.items.filter(
            (item) => item.productId.toString() !== productId
        );

        await wishlist.save();

        await wishlist.populate({
            path: "items.productId",
            select: "image title price salePrice",
        });

        const populateWishlistItems = wishlist.items.map((item) => ({
            productId: item.productId._id,
            image: item.productId.image,
            title: item.productId.title,
            price: item.productId.price,
            salePrice: item.productId.salePrice,
            addedAt: item.addedAt,
        }));

        res.status(200).json({
            success: true,
            data: {
                ...wishlist._doc,
                items: populateWishlistItems,
            },
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error",
        });
    }
};

module.exports = { addToWishlist, fetchWishlistItems, deleteWishlistItem };