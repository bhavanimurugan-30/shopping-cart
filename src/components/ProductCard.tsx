
import {
  Badge,
  Box,
  Button,
  Heading,
  HStack,
  Image,
  Text,
  VStack,
} from "@chakra-ui/react";

import { Minus, Plus, ShoppingCart } from "lucide-react";
import { memo, useCallback } from "react";

import type { Product } from "../types";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  increaseQuantity,
  decreaseQuantity,
} from "../features/cart/cartSlice";

interface Props {
  product: Product;
  onAdd: (product: Product) => void;
}

function ProductCard({ product, onAdd }: Props) {
  const dispatch = useAppDispatch();

  const quantity = useAppSelector(
    (state) =>
      state.cart.items.find(
        (item) => item.id === product.id
      )?.quantity ?? 0
  );

  const handleAdd = useCallback(
    () => onAdd(product),
    [onAdd, product]
  );

  const handleIncrease = useCallback(
    () => dispatch(increaseQuantity(product.id)),
    [dispatch, product.id]
  );

  const handleDecrease = useCallback(
    () => dispatch(decreaseQuantity(product.id)),
    [dispatch, product.id]
  );

  return (
    <Box
      bg="white"
      borderWidth="1px"
      borderColor="gray.100"
      borderRadius="2xl"
      overflow="hidden"
      transition="all .2s"
      _hover={{
        transform: "translateY(-4px)",
        shadow: "lg",
        borderColor: "green.200",
      }}
    >
      <Box bg="green.50" h="190px" p={4} position="relative">
        <Image
          src={product.image}
          alt={product.name}
          w="100%"
          h="100%"
          objectFit="contain"
        />

        <Badge
          position="absolute"
          top={3}
          left={3}
          colorPalette="green"
          borderRadius="full"
        >
          {product.category}
        </Badge>
      </Box>

      <VStack align="stretch" p={4} gap={2}>
        <Heading size="md">{product.name}</Heading>

        <Text color="gray.500" fontSize="sm" minH="40px">
          {product.description}
        </Text>

        <HStack justify="space-between" align="center">
          <Box>
            <Text fontWeight="800" fontSize="lg" color="green.800">
              ₹{product.price}
            </Text>

            <Text fontSize="xs" color="gray.500">
              per {product.unit}
            </Text>
          </Box>

          {quantity === 0 ? (
            <Button
              colorPalette="green"
              size="sm"
              borderRadius="lg"
              onClick={handleAdd}
            >
              <ShoppingCart size={15} />
              Add
            </Button>
          ) : (
            <HStack
              gap={1}
              borderWidth="1px"
              borderColor="green.200"
              borderRadius="lg"
              p={1}
              bg="green.50"
            >
              <Button
                aria-label="Decrease quantity"
                colorPalette="green"
                variant="ghost"
                size="xs"
                minW="30px"
                onClick={handleDecrease}
              >
                <Minus size={14} />
              </Button>

              <Text
                minW="22px"
                textAlign="center"
                fontWeight="700"
                color="green.800"
              >
                {quantity}
              </Text>

              <Button
                aria-label="Increase quantity"
                colorPalette="green"
                variant="ghost"
                size="xs"
                minW="30px"
                onClick={handleIncrease}
              >
                <Plus size={14} />
              </Button>
            </HStack>
          )}
        </HStack>
      </VStack>
    </Box>
  );
}

export default memo(ProductCard);
