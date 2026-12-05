import { useCallback, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Box, Button, Container, Flex, Heading, HStack, Input, SimpleGrid, Text, VStack } from '@chakra-ui/react';
import { ArrowRight, Search, Truck, Sprout, ShieldCheck } from 'lucide-react';
import { getProducts } from '../services/api';
import { useAppDispatch } from '../app/hooks';
import { addToCart } from '../features/cart/cartSlice';
import type { Category, Product } from '../types';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import LoadingState from '../components/LoadingState';
import { useShopPreferences } from '../context/ShopContext';
export default function HomePage() {
  const dispatch = useAppDispatch();
  const { preferences, dispatch: preferencesDispatch } = useShopPreferences();
  const [category, setCategory] = useState<'All' | Category>('All');
  const [search, setSearch] = useState('');
  const { data: products = [], isLoading, isError, error } = useQuery({ queryKey: ['products'], queryFn: getProducts });
  const handleAdd = useCallback((product: Product) => dispatch(addToCart(product)), [dispatch]);
  const filteredProducts = useMemo(() => products.filter((product) => (category === 'All' || product.category === category) && product.name.toLowerCase().includes(search.toLowerCase())), [products, category, search]);
  return <><Header/><Box bg="green.50"><Container maxW="1200px" px={{ base: 4, md: 8 }} py={{ base: 12, md: 20 }}><Flex align="center" gap={10} direction={{ base: 'column', md: 'row' }}><VStack align="start" flex="1" gap={5}><Text color="green.700" fontWeight="700" letterSpacing="2px" fontSize="sm">FRESHNESS YOU CAN TRUST</Text><Heading fontSize={{ base: '4xl', md: '6xl' }} lineHeight="1.05" color="green.950">Fresh Food.<br/>Healthy Living.</Heading><Text color="gray.600" fontSize="lg" maxW="520px">Discover farm-fresh fruits and vegetables, carefully selected for your everyday needs.</Text><Button colorPalette="green" size="lg" borderRadius="full" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>Shop fresh picks <ArrowRight size={18}/></Button></VStack><Box flex="1" w="100%" bg="white" borderRadius="3xl" p={5} shadow="xl"><SimpleGrid columns={2} gap={3}>{products.slice(0, 4).map((product) => <Box key={product.id} bg="green.50" borderRadius="2xl" p={3}><img src={product.image} alt={product.name} style={{ width: '100%', height: 145, objectFit: 'contain' }}/><Text textAlign="center" fontWeight="700" color="green.900">{product.name}</Text></Box>)}</SimpleGrid></Box></Flex></Container></Box>
    <Container maxW="1200px" px={{ base: 4, md: 8 }}><SimpleGrid columns={{ base: 1, md: 3 }} gap={4} py={8}>{[{ icon: <Sprout/>, title: 'Farm-fresh quality', desc: 'Handpicked everyday essentials' }, { icon: <Truck/>, title: 'Easy shopping', desc: 'A simple and convenient experience' }, { icon: <ShieldCheck/>, title: 'Trusted selection', desc: 'Quality produce for your family' }].map((item) => <HStack key={item.title} bg="white" p={4} borderRadius="xl" borderWidth="1px" borderColor="gray.100"><Box color="green.700">{item.icon}</Box><Box><Text fontWeight="700">{item.title}</Text><Text fontSize="sm" color="gray.500">{item.desc}</Text></Box></HStack>)}</SimpleGrid>
      <Box id="products" py={10}><VStack align="stretch" gap={2} mb={6}><Text color="green.700" fontSize="sm" fontWeight="700" letterSpacing="2px">HANDPICKED FOR YOU</Text><Flex justify="space-between" align={{ base: 'start', md: 'end' }} direction={{ base: 'column', md: 'row' }} gap={4}><Box><Heading size="2xl" color="gray.900">Our Fresh Products</Heading><Text color="gray.500" mt={2}>Choose your favourites and add them to your cart.</Text></Box><HStack><Search size={18} color="#718096"/><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." maxW="260px" borderRadius="full" bg="white"/></HStack></Flex></VStack>
        <Flex gap={2} wrap="wrap" mb={6}>{(['All', 'Fruits', 'Vegetables'] as const).map((item) => <Button key={item} size="sm" borderRadius="full" colorPalette={category === item ? 'green' : 'gray'} variant={category === item ? 'solid' : 'outline'} onClick={() => setCategory(item)}>{item}</Button>)}<Button size="sm" variant="ghost" onClick={() => preferencesDispatch({ type: 'TOGGLE_COMPACT' })}>{preferences.compactCards ? 'Comfortable view' : 'Compact view'}</Button></Flex>
        {isLoading ? <LoadingState/> : isError ? <Box p={5} bg="red.50" color="red.700" borderRadius="xl">Could not load products: {(error as Error).message}. Start the mock API using <b>npm run api</b>.</Box> : filteredProducts.length === 0 ? <Text py={12} textAlign="center" color="gray.500">No products match your search.</Text> : <SimpleGrid columns={{ base: 1, sm: 2, lg: preferences.compactCards ? 4 : 3 }} gap={5}>{filteredProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={handleAdd}/>)}</SimpleGrid>}
      </Box>
    </Container><Footer/></>;
}
