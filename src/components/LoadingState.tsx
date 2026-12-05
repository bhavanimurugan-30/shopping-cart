import { Center, Spinner, Text, VStack } from '@chakra-ui/react';
export default function LoadingState() { return <Center py={20}><VStack><Spinner size="xl" color="green.600"/><Text color="gray.500">Loading fresh products...</Text></VStack></Center>; }
