import React from 'react';
import { products } from '../assets/asstes';
import Product from '../component/Product';

const Shop = () => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4 mx-10">
      {products.map((item) => (
        <Product key={item.id} product={item} />
      ))}
    </section>
  );
};

export default Shop;
