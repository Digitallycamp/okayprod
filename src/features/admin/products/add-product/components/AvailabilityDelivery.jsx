import {
    Box,
    Flex,
    FormControl,
    FormLabel,
    Input,
    Text,
    Select,
    Button,
} from '@chakra-ui/react';
import { Calendar } from 'lucide-react';

const AvailabilityDelivery = ({ values, onChange }) => {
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
            <Flex align="center" gap="10px" mb="6px">
                <Flex align="center" justify="center" w="24px" h="24px" borderRadius="50%" bg="#E6F4EA" color="#2F855A">
                    <Calendar size={14} strokeWidth={2} />
                </Flex>
                <Text fontSize={{ base: '18px', md: '20px' }} fontWeight="700" lineHeight="1.3" color="#20252B">
                    Availability & Delivery
                </Text>
            </Flex>

            <FormControl mt={{ base: 5, md: 6 }}>
                <FormLabel mb="7px" fontSize="12px" fontWeight="500" color="#252A2F">
                    Booking Integration URL
                </FormLabel>
                <Text mt="5px" mb="2" fontSize="11px" lineHeight="1.5" color="#756B66">
                    Connect your Calendly or SavvyCal link to allow direct bookings.
                </Text>
                <Flex gap={2}>
                    <Input
                        name="bookingUrl"
                        value={values.bookingUrl || ''}
                        onChange={onChange}
                        placeholder="https://calendly.com/your-link"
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
                    <Button
                        h="44px"
                        px={5}
                        bg="#EDF2F7"
                        color="#252A2F"
                        fontSize="13px"
                        fontWeight="500"
                        borderRadius="8px"
                        _hover={{ bg: '#E2E8F0' }}
                    >
                        Verify
                    </Button>
                </Flex>
            </FormControl>

            <Flex gap={4} direction={{ base: 'column', sm: 'row' }} mt={{ base: 5, md: 6 }}>
                <FormControl flex="1">
                    <FormLabel mb="7px" fontSize="12px" fontWeight="500" color="#252A2F">
                        Delivery Timeline
                    </FormLabel>
                    <Select
                        name="deliveryTimeline"
                        value={values.deliveryTimeline || 'instant'}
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
                        <option value="instant">Instant (Digital)</option>
                        <option value="1-2-days">1-2 Business Days</option>
                        <option value="3-5-days">3-5 Business Days</option>
                        <option value="1-2-weeks">1-2 Weeks</option>
                        <option value="custom">Custom / Discuss with client</option>
                    </Select>
                </FormControl>
                <FormControl flex="1">
                    <FormLabel mb="7px" fontSize="12px" fontWeight="500" color="#252A2F">
                        Location Format
                    </FormLabel>
                    <Select
                        name="locationFormat"
                        value={values.locationFormat || 'remote'}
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
                        <option value="remote">Remote / Video Call</option>
                        <option value="in-person">In-Person</option>
                        <option value="hybrid">Hybrid</option>
                    </Select>
                </FormControl>
            </Flex>
        </Box>
    );
};

export default AvailabilityDelivery;