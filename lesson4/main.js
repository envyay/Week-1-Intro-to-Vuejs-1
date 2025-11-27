const app = Vue.createApp({
    data() {
        return {
            product: 'Socks',
            image: 'images/socks_blue.jpg',
            // inStock: true
            inventory: 100,
            onSale: true
        }
    }
})