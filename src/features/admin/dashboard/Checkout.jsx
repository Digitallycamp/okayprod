import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { 
    Box, Flex, Heading, Text, Button, HStack, VStack, Image, Icon, Input, Spinner, Center, Grid 
} from '@chakra-ui/react';
import { Lock, CreditCard, ArrowRight } from 'lucide-react';
import { useGetProductByIdQuery, useCreateTransactionMutation } from '../products/add-product/store/addProductApi';
import useNotify from '../../../hooks/useNotify';

export default function Checkout() {
    const { id } = useParams();
    const navigate = useNavigate();
    const notify = useNotify();

    const { data: productRes, isLoading } = useGetProductByIdQuery(id);
    const product = productRes?.data;

    const [createTransaction, { isLoading: isProcessing }] = useCreateTransactionMutation();

    // Form state
    const [email, setEmail] = useState('');
    const [cardName, setCardName] = useState('');
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvc, setCvc] = useState('');

    const handleCompletePurchase = async (e) => {
        e.preventDefault();
        if (!product) return;

        try {
            // 1. Create the transaction in the DB
            const transactionData = {
                orderId: `ORD-${Date.now()}`,
                customer: { 
                    name: cardName || "Guest User", 
                    email: email || "guest@example.com", 
                    initials: "GU" 
                },
                product: { 
                    name: product.product_name, 
                    type: product.product_type 
                },
                amount: product.product_price,
                status: 'COMPLETED',
                transactionDate: new Date().toISOString()
            };

            const res = await createTransaction(transactionData).unwrap();
            
            // 2. Navigate to the success page and pass the transaction data
            navigate(`/dashboard/order-confirmed/${res.data._id}`, { 
                state: { transaction: res.data, product } 
            });

        } catch (err) {
            notify('error', 'Checkout Failed', err?.data?.message || 'Something went wrong.');
        }
    };

    if (isLoading) return <Center minH="100vh"><Spinner color="#F48031" size="xl" /></Center>;
    if (!product) return <Center minH="100vh"><Text>Product not found.</Text></Center>;

    return (
        <Box bg="#F7FAFE" minH="100vh" py={10} px={{ base: 4, md: 8 }}>
            <Box maxW="1000px" mx="auto">
                <Heading fontSize="5xl" fontWeight="800" mb={10} color="#061A1C">Checkout</Heading>

                <form onSubmit={handleCompletePurchase}>
                    <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={8}>
                        
                        {/* Left Column - Forms */}
                        <VStack align="stretch" spacing={6}>
                            {/* Contact Info */}
                            <Box bg="white" p={8} borderRadius="2xl" border="1px solid" borderColor="gray.100">
                                <HStack spacing={4} mb={6}>
                                    <Flex w="32px" h="32px" bg="#F48031" color="white" borderRadius="full" align="center" justify="center" fontWeight="700">1</Flex>
                                    <Heading fontSize="xl">Contact Information</Heading>
                                </HStack>
                                <Text fontSize="sm" fontWeight="600" mb={2}>Email Address</Text>
                                <Input 
                                    placeholder="hello@creator.com" bg="#F8F9FA" h="50px" borderRadius="lg"
                                    value={email} onChange={(e) => setEmail(e.target.value)} required
                                />
                            </Box>

                            {/* Payment Method */}
                            <Box bg="white" p={8} borderRadius="2xl" border="1px solid" borderColor="gray.100">
                                <HStack spacing={4} mb={6}>
                                    <Flex w="32px" h="32px" bg="gray.200" color="gray.600" borderRadius="full" align="center" justify="center" fontWeight="700">2</Flex>
                                    <Heading fontSize="xl">Payment Method</Heading>
                                </HStack>
                                
                                <VStack align="stretch" spacing={4}>
                                    <Box>
                                        <Text fontSize="sm" fontWeight="600" mb={2}>Name on Card</Text>
                                        <Input placeholder="Jane Doe" bg="#F8F9FA" h="50px" borderRadius="lg" value={cardName} onChange={(e) => setCardName(e.target.value)} required />
                                    </Box>
                                    <Box>
                                        <Text fontSize="sm" fontWeight="600" mb={2}>Card Number</Text>
                                        <Input placeholder="0000 0000 0000 0000" bg="#F8F9FA" h="50px" borderRadius="lg" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} required />
                                    </Box>
                                    <HStack spacing={4}>
                                        <Box flex={1}>
                                            <Text fontSize="sm" fontWeight="600" mb={2}>Expiry Date</Text>
                                            <Input placeholder="MM/YY" bg="#F8F9FA" h="50px" borderRadius="lg" value={expiry} onChange={(e) => setExpiry(e.target.value)} required />
                                        </Box>
                                        <Box flex={1}>
                                            <Text fontSize="sm" fontWeight="600" mb={2}>CVC</Text>
                                            <Input placeholder="123" bg="#F8F9FA" h="50px" borderRadius="lg" value={cvc} onChange={(e) => setCvc(e.target.value)} required />
                                        </Box>
                                    </HStack>
                                </VStack>

                                <HStack justify="center" mt={6} color="green.500" spacing={2}>
                                    <Icon as={Lock} boxSize={4} />
                                    <Text fontSize="sm" fontWeight="500">Secure Encrypted Checkout</Text>
                                </HStack>
                            </Box>
                        </VStack>

                        {/* Right Column - Order Summary */}
                        <Box bg="#FDF8F5" p={8} borderRadius="2xl" h="fit-content">
                            <Heading fontSize="2xl" mb={6}>Order Summary</Heading>
                            
                            <HStack spacing={4} mb={8}>
                                <Box w="80px" h="80px" borderRadius="lg" overflow="hidden" bg="white">
                                    <Image src={product.cover_image?.[0]?.url} alt={product.product_name} w="full" h="full" objectFit="cover" />
                                </Box>
                                <Box flex={1}>
                                    <Text fontSize="xs" fontWeight="700" color="gray.500" textTransform="uppercase" mb={1}>{product.product_type}</Text>
                                    <Text fontWeight="700" fontSize="lg" mb={1}>{product.product_name}</Text>
                                    <Text fontSize="sm" color="gray.500">Advanced UI design techniques</Text>
                                </Box>
                                <Text fontWeight="700" fontSize="xl">${product.product_price}</Text>
                            </HStack>

                            <VStack align="stretch" spacing={3} mb={6} borderTop="1px solid" borderColor="gray.200" pt={6}>
                                <Flex justify="space-between">
                                    <Text color="gray.600">Subtotal</Text>
                                    <Text fontWeight="600">${product.product_price.toFixed(2)}</Text>
                                </Flex>
                                <Flex justify="space-between">
                                    <Text color="gray.600">Tax (Calculated at next step)</Text>
                                    <Text fontWeight="600">--</Text>
                                </Flex>
                            </VStack>

                            <Flex justify="space-between" align="center" mb={8}>
                                <Text fontWeight="700" fontSize="lg">TOTAL</Text>
                                <Text fontWeight="800" fontSize="3xl">${product.product_price.toFixed(2)}</Text>
                            </Flex>

                            <Button 
                                type="submit" 
                                w="full" 
                                bg="#F48031" 
                                color="white" 
                                h="60px" 
                                borderRadius="xl" 
                                fontSize="lg" 
                                fontWeight="700"
                                rightIcon={<ArrowRight size={20} />}
                                _hover={{ bg: '#E06B1A' }}
                                isLoading={isProcessing}
                            >
                                Complete Purchase
                            </Button>
                        </Box>
                    </Grid>
                </form>
            </Box>
        </Box>
    );
}