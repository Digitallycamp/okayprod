import { Sparkles } from 'lucide-react';
import {
    Box,
    Flex,
    FormControl,
    FormLabel,
    Input,
    Text,
    Textarea,
    SimpleGrid,
    Select,
} from '@chakra-ui/react';

const ServiceDetails = ({ values, onChange }) => {
    return (
        <Box
            bg="white"
            border="1px solid"
            borderColor="#E2E8F0"
            borderRadius="14px"
            px={{ base: 5, md: 6 }}
            py={{ base: 5, md: 6 }}
            boxShadow="0 1px 2px rgba(16, 24, 40, 0.03)"
        >
            <Text fontSize={{ base: '18px', md: '20px' }} fontWeight="700" lineHeight="1.3" color="#20252B">
                Service Details
            </Text>

            <FormControl mt={{ base: 5, md: 6 }}>
                <FormLabel mb="7px" fontSize="12px" fontWeight="500" color="#252A2F">
                    Service Name
                </FormLabel>
                <Input
                    name="name"
                    value={values.name}
                    onChange={onChange}
                    placeholder="e.g., 1-on-1 Branding Consultation"
                    h="44px"
                    px="12px"
                    borderRadius="8px"
                    borderColor="#DCE4ED"
                    bg="#F8FAFC"
                    fontSize="13px"
                    color="#252A2F"
                    _placeholder={{ color: "#A6AEB8" }}
                    _hover={{ borderColor: "#CBD5E1" }}
                    _focus={{ borderColor: "#FF7A2F", boxShadow: "0 0 0 1px #FF7A2F" }}
                />
            </FormControl>

            <FormControl mt={{ base: 5, md: 6 }}>
                <Flex align={{ base: 'flex-start', sm: 'center' }} justify="space-between" gap={3} mb="7px">
                    <FormLabel mb="0" fontSize="12px" fontWeight="500" color="#252A2F">
                        Description
                    </FormLabel>
                    <Flex as="button" type="button" align="center" gap="4px" flexShrink={0} color="#B65A17" fontSize="10px" fontWeight="600" cursor="pointer" _hover={{ color: "#8F4512" }}>
                        <Sparkles size={14} strokeWidth={2} />
                        <Text>Generate with AI</Text>
                    </Flex>
                </Flex>
                <Textarea
                    name="description"
                    value={values.description}
                    onChange={onChange}
                    placeholder="Detail the scope, deliverables, and outcome of this service..."
                    minH="88px"
                    resize="vertical"
                    px="12px"
                    py="12px"
                    borderRadius="8px"
                    borderColor="#DCE4ED"
                    bg="#F8FAFC"
                    fontSize="13px"
                    lineHeight="1.5"
                    color="#252A2F"
                    _placeholder={{ color: "#A6AEB8" }}
                    _hover={{ borderColor: "#CBD5E1" }}
                    _focus={{ borderColor: "#FF7A2F", boxShadow: "0 0 0 1px #FF7A2F" }}
                />
            </FormControl>

            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 5, md: 6 }} mt={{ base: 5, md: 6 }}>
                <FormControl>
                    <FormLabel mb="7px" fontSize="12px" fontWeight="500" color="#252A2F">
                        Base Price
                    </FormLabel>
                    <Flex position="relative" align="center">
                        <Text position="absolute" left="12px" zIndex={1} fontSize="13px" color="#756B66" pointerEvents="none">
                            &#8358;
                        </Text>
                        <Input
                            name="price"
                            type="number"
                            min="0"
                            step="0.01"
                            value={values.price}
                            onChange={onChange}
                            placeholder="0.00"
                            h="44px"
                            pl="28px"
                            pr="12px"
                            borderRadius="8px"
                            borderColor="#DCE4ED"
                            bg="#F8FAFC"
                            fontSize="13px"
                            color="#252A2F"
                            _placeholder={{ color: "#A6AEB8" }}
                            _hover={{ borderColor: "#CBD5E1" }}
                            _focus={{ borderColor: "#FF7A2F", boxShadow: "0 0 0 1px #FF7A2F" }}
                        />
                    </Flex>
                </FormControl>
                <FormControl>
                    <FormLabel mb="7px" fontSize="12px" fontWeight="500" color="#252A2F">
                        Pricing Model
                    </FormLabel>
                    <Select
                        name="pricingModel"
                        value={values.pricingModel || 'fixed'}
                        onChange={onChange}
                        h="44px"
                        borderRadius="8px"
                        borderColor="#DCE4ED"
                        bg="#F8FAFC"
                        fontSize="13px"
                        color="#252A2F"
                        _hover={{ borderColor: "#CBD5E1" }}
                        _focus={{ borderColor: "#FF7A2F", boxShadow: "0 0 0 1px #FF7A2F" }}
                    >
                        <option value="fixed">Fixed Rate</option>
                        <option value="hourly">Hourly Rate</option>
                        <option value="daily">Daily Rate</option>
                        <option value="project">Per Project</option>
                    </Select>
                </FormControl>
            </SimpleGrid>
        </Box>
    );
};

export default ServiceDetails;