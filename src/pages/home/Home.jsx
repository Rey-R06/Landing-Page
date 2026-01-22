import React from 'react'
import Header from "../../componets/header/Header";
import Footer from "../../componets/footer/Footer";
import Hero from "../../componets/hero/Hero";
import ProductsStory from '../../componets/productsStory/ProductsStory';

export default function Home() {
  return (
    <>
    <Header />
    <Hero />
    <ProductsStory />
    <Footer />
    </>
  )
}
