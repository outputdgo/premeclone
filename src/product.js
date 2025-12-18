class Product {
    constructor(name, price, description, category) {
        this.name = name;
        this.category = category;
        this.price = price;
        this.description = description;
        this.sizes = ['Small', 'Medium', 'Large', 'XL'];
        this.colorVariants = []; // Array of {color: 'Red', images: ['url1', 'url2']}
    }

    addColorVariant(color, images) {
        this.colorVariants.push({ color, images });
    }
}