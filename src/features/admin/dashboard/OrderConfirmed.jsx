import { useLocation, useNavigate } from 'react-router';
import { Box, Flex, Heading, Text, Button, HStack, VStack, Image, Icon, Divider, Center } from '@chakra-ui/react';
import { Check, Download, ArrowLeft } from 'lucide-react';

export default function OrderConfirmed() {
    const location = useLocation();
    const navigate = useNavigate();
    
    // Get data passed from Checkout.jsx
    const { transaction, product } = location.state || {};

    // If someone refreshes the page and loses state, fallback to dashboard
    if (!transaction) {
        return (
            <Center minH="100vh" flexDir="column" gap={4}>
                <Text>Order details not found.</Text>
                <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
            </Center>
        );
    }

    return (
        <Box bg="#F7FAFE" minH="100vh" py={16} px={4}>
            <Box maxW="800px" mx="auto" textAlign="center">
                
                {/* Success Icon */}
                <Flex w="80px" h="80px" bg="#22C55E" borderRadius="full" align="center" justify="center" mx="auto" mb={6}>
                    <Icon as={Check} boxSize={10} color="white" strokeWidth={3} />
                </Flex>

                <Heading fontSize="5xl" fontWeight="800" color="#061A1C" mb={4}>
                    Thank you for your purchase!
                </Heading>
                <Text fontSize="lg" color="gray.600" mb={10}>
                    Your order <Text as="span" fontWeight="700">#{transaction.orderId}</Text> has been confirmed. A receipt<br/>
                    has been sent to your email.
                </Text>

                {/* Receipt Card */}
                <Box bg="white" borderRadius="2xl" overflow="hidden" boxShadow="lg" textAlign="left" mb={8}>
                    {/* Header */}
                    <Flex bg="#FDF8F5" p={8} justify="space-between" align="center">
                        <Box>
                            <Heading fontSize="2xl" mb={1}>Ready to Download</Heading>
                            <Text color="gray.600">Your digital assets are available immediately.</Text>
                        </Box>
                        <Button bg="#9A4600" color="white" leftIcon={<Download size={18} />} h="48px" px={6} borderRadius="lg" _hover={{ bg: '#7A3600' }}>
                            Download All Files
                        </Button>
                    </Flex>

                    {/* Order Summary */}
                    <Box p={8}>
                        <Text fontSize="xs" fontWeight="700" color="gray.500" letterSpacing="wider" mb={4}>ORDER SUMMARY</Text>
                        
                        <VStack align="stretch" spacing={4} mb={6}>
                            {/* Render the product */}
                            <Flex border="1px solid" borderColor="gray.100" borderRadius="xl" p={4} align="center" justify="space-between">
                                <HStack spacing={4}>
                                    <Box w="60px" h="60px" borderRadius="lg" overflow="hidden" bg="gray.50">
                                        <Image src={product.cover_image?.[0]?.url} alt="Product" w="full" h="full" objectFit="cover" />
                                    </Box>
                                    <Box>
                                        <Text fontWeight="700">{product.product_name}</Text>
                                        <Text fontSize="sm" color="gray.500" textTransform="capitalize">{product.product_type} Asset • 1.2 GB</Text>
                                    </Box>
                                </HStack>
                                <HStack spacing={6}>
                                    <Text fontWeight="600">${product.product_price.toFixed(2)}</Text>
                                    <Icon as={Download} color="#9A4600" boxSize={5} cursor="pointer" />
                                </HStack>
                            </Flex>
                        </VStack>

                        <Divider mb={6} />

                        <VStack align="stretch" spacing={2} mb={6}>
                            <Flex justify="space-between">
                                <Text color="gray.600">Subtotal</Text>
                                <Text fontWeight="500">${product.product_price.toFixed(2)}</Text>
                            </Flex>
                            <Flex justify="space-between">
                                <Text color="gray.600">Tax</Text>
                                <Text fontWeight="500">$0.00</Text>
                            </Flex>
                        </VStack>

                        <Divider mb={6} />

                        <Flex justify="space-between" align="center">
                            <Text fontWeight="800" fontSize="2xl">Total</Text>
                            <Text fontWeight="800" fontSize="2xl" color="#9A4600">${product.product_price.toFixed(2)}</Text>
                        </Flex>
                    </Box>
                </Box>

                <HStack justify="center" spacing={8}>
                    <Button variant="outline" leftIcon={<ArrowLeft size={18} />} h="50px" px={8} borderRadius="lg" onClick={() => navigate('/dashboard')}>
                        Continue Shopping
                    </Button>
                    <Text fontWeight="600" cursor="pointer" _hover={{ textDecoration: 'underline' }}>View Invoice</Text>
                </HStack>

            </Box>
        </Box>
    );
}