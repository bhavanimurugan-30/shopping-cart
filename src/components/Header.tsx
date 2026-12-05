import { Box, Button, Flex, HStack, Text } from '@chakra-ui/react';
import { ShoppingBasket, ShoppingCart, Leaf } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useAppSelector } from '../app/hooks';
export default function Header() {
  const count = useAppSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));
  return <Box as="header" bg="white" borderBottomWidth="1px" borderColor="gray.100" position="sticky" top="0" zIndex="10">
    <Flex maxW="1200px" mx="auto" px={{ base: 4, md: 8 }} h="76px" align="center" justify="space-between">
      <Link to="/"><HStack gap={2}><Box bg="green.600" color="white" p={2} borderRadius="xl"><Leaf size={23}/></Box><Box><Text fontSize="2xl" fontWeight="800" letterSpacing="-1px" color="green.800">ZEIT</Text><Text fontSize="2xs" color="gray.500" letterSpacing="2px" mt="-1">FRESH MARKET</Text></Box></HStack></Link>
      <HStack gap={{ base: 3, md: 7 }}><NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink><NavLink to="/orders" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>My Orders</NavLink><Link to="/cart"><Button colorPalette="green" variant="solid" size="md" borderRadius="full"><ShoppingCart size={17}/> Cart <Box as="span" bg="white" color="green.800" borderRadius="full" px={2} fontSize="xs" fontWeight="bold">{count}</Box></Button></Link></HStack>
    </Flex>
  </Box>;
}
