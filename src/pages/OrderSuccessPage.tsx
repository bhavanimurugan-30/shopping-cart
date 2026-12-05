import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { Box, Button, Container, Heading, Text, VStack } from '@chakra-ui/react';
import { CheckCircle2 } from 'lucide-react';
import Header from '../components/Header'; import Footer from '../components/Footer'; import { getOrders } from '../services/api';
export default function OrderSuccessPage() {
  const { id } = useParams(); const { data: orders = [] } = useQuery({ queryKey: ['orders'], queryFn: getOrders }); const order = orders.find((item) => item.id === id);
  return <><Header/><Container maxW="650px" py={20}><VStack bg="white" p={10} borderRadius="3xl" textAlign="center" gap={4} borderWidth="1px"><CheckCircle2 size={64} color="#16834b"/><Heading size="2xl">Order placed!</Heading><Text color="gray.600">Thank you for shopping with ZEIT. Your order has been saved successfully.</Text>{order && <Box bg="green.50" p={4} borderRadius="xl" w="100%"><Text color="gray.600" fontSize="sm">Order number</Text><Heading size="md" color="green.800">{order.orderNumber}</Heading><Text mt={2} fontWeight="700">Total: ₹{order.total.toFixed(2)}</Text></Box>}<Link to="/orders"><Button colorPalette="green" size="lg">View my orders</Button></Link><Link to="/"><Text color="green.700" fontWeight="600">Continue shopping</Text></Link></VStack></Container><Footer/></>;
}
