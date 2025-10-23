import Product from "./components/Product.jsx";
import Header from "./components/Header.jsx";
import Shop from "./components/Shop.jsx";
import { DUMMY_PRODUCTS } from "./dummy-products.js";
import CartContextProvider from "./store/shopping-cart-context.jsx";

function App() {
	// CartContext works with React 19 or higher, else us <contextName>.Provider/
	return (
		<CartContextProvider>
			<Header />
			<Shop>
				{DUMMY_PRODUCTS.map((product) => (
					<li key={product.id}>
						<Product {...product} />
					</li>
				))}
			</Shop>
		</CartContextProvider>
	);
}

export default App;
