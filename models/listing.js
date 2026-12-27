const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const listingSchema= new Schema({
    title:{
        type: String,
        required: true,
    },
    description: String,
    // image: {
    //     url: String,
    //     filename: String,
    //     default: "https://images.unsplash.com/photo-1756334324139-b1e23f33cc03?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    //     set: (v)=> v==="" ? "https://images.unsplash.com/photo-1756334324139-b1e23f33cc03?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" : v,
    // },
    // Corrected code
    image: {
        url: {
            type: String,
            default: "https://images.unsplash.com/photo-1756334324139-b1e23f33cc03?q=80&w=1974&auto=format&fit=crop&ixlib-rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            set: (v) => v === "" ? "https://images.unsplash.com/photo-1756334324139-b1e23f33cc03?q=80&w=1974&auto=format&fit=crop&ixlib-rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" : v,
        },
    filename: {
        type: String,
    },
},
    price:Number,
    location: String,
    country: String,
});

const Listing=mongoose.model("Listing", listingSchema); // collection mane is Listing which in db shown as listings

module.exports = Listing;