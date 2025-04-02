import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../Store/cartSlice";
import {
  Box,
  Stack,
  Image,
  Text,
  Button,
  Input,
  FormControl,
  FormLabel,
  useToast,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@chakra-ui/react";

function ShoppingCart() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + shipping;

  const handleCheckout = (e) => {
    e.preventDefault();
    // Simulate checkout process
    setTimeout(() => {
      dispatch(clearCart());
      onClose();
      toast({
        title: "Order placed successfully!",
        description: "Thank you for your purchase.",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
    }, 1500);
  };

  return (
    <Box p={5}>
      {cartItems.length === 0 ? (
        <Text fontSize="xl">Your cart is empty</Text>
      ) : (
        <Stack spacing={5}>
          {cartItems.map((item) => (
            <Box
              key={item.id}
              p={4}
              borderWidth="1px"
              borderRadius="lg"
              display="flex"
              alignItems="center"
            >
              <Image
                src={item.image}
                alt={item.name}
                boxSize="100px"
                objectFit="cover"
                mr={4}
              />
              <Stack flex={1}>
                <Text fontSize="xl">{item.name}</Text>
                <Text>${item.price * item.quantity}</Text>
                <Stack direction="row" align="center">
                  <Button
                    size="sm"
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                  >
                    -
                  </Button>
                  <Text>{item.quantity}</Text>
                  <Button
                    size="sm"
                    onClick={() => dispatch(increaseQuantity(item.id))}
                  >
                    +
                  </Button>
                  <Button
                    colorScheme="red"
                    size="sm"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Remove
                  </Button>
                </Stack>
              </Stack>
            </Box>
          ))}

          <Box borderTopWidth="1px" pt={4}>
            <Stack spacing={2}>
              <Text>Subtotal: ${subtotal.toFixed(2)}</Text>
              <Text>Shipping: ${shipping.toFixed(2)}</Text>
              <Text fontSize="xl" fontWeight="bold">
                Total: ${total.toFixed(2)}
              </Text>
            </Stack>
            <Button colorScheme="green" mt={4} onClick={onOpen}>
              Proceed to Checkout
            </Button>
          </Box>

          <Modal isOpen={isOpen} onClose={onClose}>
            <ModalOverlay />
            <ModalContent>
              <ModalHeader>Checkout</ModalHeader>
              <ModalBody>
                <Stack as="form" spacing={4} onSubmit={handleCheckout}>
                  <FormControl isRequired>
                    <FormLabel>Name</FormLabel>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Email</FormLabel>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Shipping Address</FormLabel>
                    <Input
                      value={formData.address}
                      onChange={(e) =>
                        setFormData({ ...formData, address: e.target.value })
                      }
                    />
                  </FormControl>
                </Stack>
              </ModalBody>
              <ModalFooter>
                <Button variant="ghost" mr={3} onClick={onClose}>
                  Cancel
                </Button>
                <Button colorScheme="green" onClick={handleCheckout}>
                  Place Order
                </Button>
              </ModalFooter>
            </ModalContent>
          </Modal>
        </Stack>
      )}
    </Box>
  );
}

export default ShoppingCart;
