import Product from '../models/Product.js'


export const addProduct = async (req, res) => {
    try {
        console.log("BODY:", req.body);
        console.log("FILE:", req.file);

        if (!req.file) {
            return res.status(400).json({ message: "Image is required" });
        }
        const { name, category, description, price, stock } = req.body;

        const newProduct = new Product({
            name,
            category,
            description,
            price,
            stock,
            image: `/uploads/${req.file.filename}`


        });
        await newProduct.save()
        return res.status(201).json({ message: 'Product Added Successfully' })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            error: error.message
        })
    }
}
export const getProducts = async (req, res) => {
    try {
        const { category, keyword, maxPrice, minPrice } = req.query;

        let query = {};
        if (keyword && keyword.trim() !== '') {
            query.name = { $regex: keyword, $options: 'i' };

        }
        if (category && category.trim() !== '') {
            query.category = category
        }
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) {
                query.price.$gte = Number(minPrice);
            }
            if (maxPrice) {

                query.price.$lte = Number(maxPrice);
            }
        }

        const product = await Product.find(query);
        res.json(product);

    } catch (error) {
        res.status(500).json({ error: error.message });

    }
}
export const getOneProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
        res.json(product)

    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}
export const updateProduct = async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({ message: "Admin Only" })
        }   

        const { name, category, description, stock, price } = req.body;
        console.log(req.body)
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product Not Found' })
        }
        product.name = name || product.name;
        product.description = description || product.description;
        product.category = category || product.category;
        product.price = price || product.price;
        product.stock = stock || product.stock;
        if (req.file) {
            // if new image upload so update  it , other keep old one   
            product.image = req.file.filename
        }

        await product.save()
        res.json({message:"Product Updated Successfully"})
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
}
export const deleteProduct = async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Admin Only' })
        }
        const product = await Product.findById(req.params.id)
        if (!product) {
            return res.status(404).json({ message: "Product Not Found" })
        }
        await product.deleteOne();
        res.json({ message: 'product Deleted Successfully' })
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
}