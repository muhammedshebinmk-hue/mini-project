const Product = require("../models/productModel");

const productController = {


  createProduct:async(req,res)=>{

    const {name,description,price,image} = req.body;

    try {

      const product = await Product.create({
        name,
        description,
        price,
        image
      })

      res.status(201).json({
        message:"product created sucessfully",
        product
      })

    } catch (error) {

        console.log(error);
        res.status(500).json({
          message:"Internal Server Error"
        })
        
      
    }


  },
  viewAll: async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({
      message: "Prodct retrieved sucessfully",
      products
    })
  } catch (error) {
    res.status(500).json({
      message: "internal server error"
    })
  }
},
view: async (req, res) => {

  const {id} = req.params;

  try {
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json({
      message: "product retrieved sucessfully",
      product
    });

  } catch (error) {
    res.status(500).json({
      message: "Internal server error"
    });
  }
},

updateProduct: async (req, res) => {
    const {id} = req.params;
    const {name, description, price, image} = req.body;
    try {
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }
        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price || product.price;
        product.image = image || product.image;
        await product.save();
        res.status(200).json({
            message: "Product updated successfully",
            product
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
},

deleteProduct: async (req, res) => {
    const {id} = req.params;

    try {
        const product = await Product.findById(id);

        if(!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        await Product.findByIdAndDelete(id);

        res.status(200).json({
            message: "Product deleted"
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}



}


module.exports = productController;
