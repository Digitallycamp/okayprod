import {
	Box, Flex, Heading, Text, Button, Icon, Table, Thead, Tbody, Tr, Th, Td, Badge, VStack, HStack, SimpleGrid, Spinner, Center,
} from '@chakra-ui/react';
import { Wallet, Calendar, ArrowDownToLine, Landmark, CheckCircle, ChevronDown } from 'lucide-react';
import PageHeader from '../dashboard/components/pageHeader';
import { useGetBillingDetailsQuery } from './store/billingApi';

const formatCurrency = (amount) => {
	const isNegative = amount < 0;
	const formatted = Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2 });
	return `${isNegative ? '-' : '+'}$${formatted}`;
};

export default function PaymentBilling() {
	// Fetch from backend
	const { data: billingRes, isLoading } = useGetBillingDetailsQuery();
	const billing = billingRes?.data;

	if (isLoading) {
		return <Center minH="300px"><Spinner color="#A94F00" size="lg" /></Center>;
	}

	if (!billing) return null;

	return (
		<Box w="full" pb={10}>
			<PageHeader
				title="Payouts & Billing"
				description="Manage your connected bank accounts, review your available balance, and download transaction histories. Securely route your earnings to your preferred destination."
				mb={8}
			/>

			{/* Top Cards */}
			<SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6} mb={10}>
				{/* Available Balance Card */}
				<Box bg="white" p={8} borderRadius="2xl" boxShadow="sm" border="1px solid" borderColor="gray.100">
					<Text fontSize="sm" fontWeight="600" color="gray.500" letterSpacing="wider" mb={2}>
						AVAILABLE BALANCE
					</Text>
					<Flex align="baseline" gap={2} mb={4}>
						<Heading fontSize="5xl" fontWeight="800" color="#061A1C">
							${billing.availableBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
						</Heading>
						<Text fontSize="xl" fontWeight="600" color="gray.500">
							{billing.currency}
						</Text>
					</Flex>
					<Text fontSize="sm" color="green.500" fontWeight="600" mb={6}>
						↗ +${billing.weeklyGrowth.toFixed(2)} this week
					</Text>
					
					<HStack spacing={4}>
						<Button bg="#9A4600" color="white" leftIcon={<Wallet size={18} />} h="44px" px={6} borderRadius="lg" _hover={{ bg: '#7A3600' }}>
							Withdraw Funds
						</Button>
						<Button variant="outline" borderColor="#E5EBF2" leftIcon={<Calendar size={18} />} h="44px" px={6} borderRadius="lg" _hover={{ bg: 'gray.50' }}>
							View Schedule
						</Button>
					</HStack>
				</Box>

				{/* Payout Method Card */}
				<Box bg="#F8F9FA" p={8} borderRadius="2xl" border="1px solid" borderColor="gray.100">
					<Flex justify="space-between" align="center" mb={4}>
						<Text fontSize="sm" fontWeight="600" color="gray.500" letterSpacing="wider">
							ACTIVE PAYOUT METHOD
						</Text>
						<Button variant="ghost" size="sm" color="#9A4600" fontSize="sm" fontWeight="600">
							Edit
						</Button>
					</Flex>

					<Box bg="white" p={4} borderRadius="xl" mb={6} boxShadow="sm">
						<HStack spacing={4}>
							<Center w="40px" h="40px" bg="#E6F4F1" borderRadius="full">
								<Icon as={Landmark} color="#0D9488" boxSize={5} />
							</Center>
							<Box>
								<HStack spacing={2}>
									<Text fontWeight="600" color="gray.800">{billing.payoutMethod.bankName}</Text>
									{billing.payoutMethod.isVerified && (
										<HStack spacing={1} color="green.500">
											<Icon as={CheckCircle} boxSize={3.5} />
											<Text fontSize="xs" fontWeight="600">Verified</Text>
										</HStack>
									)}
								</HStack>
								<Text fontSize="sm" color="gray.500" letterSpacing="widest">
									**** **** **** {billing.payoutMethod.accountLast4}
								</Text>
							</Box>
						</HStack>
					</Box>

					<VStack align="stretch" spacing={3}>
						<Flex justify="space-between">
							<Text fontSize="sm" color="gray.600">Payout Schedule</Text>
							<Text fontSize="sm" fontWeight="600" color="gray.800">{billing.payoutSchedule}</Text>
						</Flex>
						<Flex justify="space-between">
							<Text fontSize="sm" color="gray.600">Next Payout</Text>
							<Text fontSize="sm" fontWeight="600" color="gray.800">{billing.nextPayoutDate}</Text>
						</Flex>
					</VStack>
				</Box>
			</SimpleGrid>

			{/* Recent Activity Table */}
			<Flex justify="space-between" align="flex-end" mb={4}>
				<Box>
					<Heading fontSize="2xl" fontWeight="700" color="#061A1C" mb={1}>
						Recent Activity
					</Heading>
					<Text color="gray.500">Your latest payouts and withdrawals</Text>
				</Box>
				<Button variant="ghost" color="#9A4600" fontWeight="600" rightIcon={<ArrowDownToLine size={18} />} _hover={{ bg: 'transparent', textDecoration: 'underline' }}>
					Download CSV
				</Button>
			</Flex>

			<Box bg="white" borderRadius="xl" border="1px solid" borderColor="gray.100" overflow="hidden">
				<Table variant="simple">
					<Thead bg="#F8F9FA">
						<Tr>
							<Th color="gray.500" fontSize="xs" letterSpacing="wider">TRANSACTION</Th>
							<Th color="gray.500" fontSize="xs" letterSpacing="wider">DATE</Th>
							<Th color="gray.500" fontSize="xs" letterSpacing="wider">STATUS</Th>
							<Th color="gray.500" fontSize="xs" letterSpacing="wider" textAlign="right">AMOUNT</Th>
						</Tr>
					</Thead>
					<Tbody>
						{billing.transactions.map((tx, idx) => (
							<Tr key={idx}>
								<Td>
									<HStack spacing={3}>
										<Center w="32px" h="32px" bg={tx.type === 'sale' ? '#F0F9FF' : '#F1F5F9'} borderRadius="full">
											<Icon as={tx.type === 'sale' ? ArrowDownToLine : Landmark} color={tx.type === 'sale' ? '#0EA5E9' : '#64748B'} boxSize={4} />
										</Center>
										<Text fontWeight="500" color="gray.800">{tx.title}</Text>
									</HStack>
								</Td>
								<Td color="gray.600">{tx.date}</Td>
								<Td>
									<Badge 
										bg={tx.status === 'Cleared' ? '#E6F4F1' : tx.status === 'Paid' ? '#F1F5F9' : '#FFF7ED'} 
										color={tx.status === 'Cleared' ? '#0D9488' : tx.status === 'Paid' ? '#475569' : '#EA580C'}
										px={2} py={1} borderRadius="full" fontSize="xs" textTransform="none"
									>
										● {tx.status}
									</Badge>
								</Td>
								<Td textAlign="right" fontWeight="600" color={tx.amount > 0 ? 'green.500' : 'gray.800'}>
									{formatCurrency(tx.amount)}
								</Td>
							</Tr>
						))}
					</Tbody>
				</Table>
				<Flex justify="center" py={4} borderTop="1px solid" borderColor="gray.100">
					<Button variant="ghost" color="gray.500" rightIcon={<ChevronDown size={16} />} size="sm" _hover={{ bg: 'transparent', color: 'gray.800' }}>
						Load More Activity
					</Button>
				</Flex>
			</Box>
		</Box>
	);
}