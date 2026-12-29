import { useEffect, useState } from 'react';
import { FlatList } from 'react-native';
import { ProductItem, ProductsResponse } from '../../types/type';
import RenderItem from './RenderItem';


const ImageSlider = () => {
  const [bannerData, setBannerData] = useState<ProductItem[]>([]);

  const getProducts = async (): Promise<void> => {
    const response = await fetch('https://dummyjson.com/products?limit=4');

    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    const data: ProductsResponse = await response.json();

    setBannerData(data.products);
  };

  useEffect(() => {
    getProducts()
  }, []);

  console.log(bannerData)

  return <FlatList data={bannerData} renderItem={RenderItem}/>;
};
export default ImageSlider;
