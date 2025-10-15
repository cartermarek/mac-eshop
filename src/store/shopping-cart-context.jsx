import { createContext } from "react";

export const CartContext = createContext({
	items: [],
	addItemToCart: () => {},
}); // create context value for you  // Object that contains React component
