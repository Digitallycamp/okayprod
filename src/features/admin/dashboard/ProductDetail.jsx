import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
	Box, Flex, Heading, Text, Button, HStack, VStack, SimpleGrid, Icon, Image, Grid, Spinner, Center, Divider,
} from '@chakra-ui/react';
import { Play, Bookmark, Calendar, Infinity, Award, Layout, Type, Zap, Code, ChevronDown, FileText, HelpCircle } from 'lucide-react';
import { useGetProductByIdQuery } from '../products/add-product/store/addProductApi';

export default function ProductDetail() {
	const { id } = useParams();
	const navigate = useNavigate();
	const [activeThumb, setActiveThumb] = useState(0);

	// Fetch the specific product from backend
	const { data: productRes, isLoading, isError } = useGetProductByIdQuery(id);
	const product = productRes?.data;

	if (isLoading) {
		return (
			<Center minH="100vh" bg="#F7FAFE">
				<Spinner color="#F48031" size="xl" thickness="4px" />
			</Center>
		);
	}

	if (isError || !product) {
		return (
			<Center minH="100vh" bg="#F7FAFE" flexDir="column" gap={4}>
				<Heading size="lg">Product not found</Heading>
				<Button onClick={() => navigate('/dashboard/inventory')} bg="#F48031" color="white">
					Back to Inventory
				</Button>
			</Center>
		);
	}

	// Map Backend data to Figma Layout fields
	const mainImage = product.cover_image?.[0]?.url || 'https://placehold.co/1200x600?text=No+Image';
	const price = product.product_price;
	// Assuming original price is 50% higher for the "SAVE 33%" UI
	const originalPrice = Math.round(price * 1.5); 
	const discount = 'SAVE 33%';
	
	// Fake thumbnails since backend only stores 1 cover image
	const thumbnails = [
		mainImage,
		'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&q=80&w=400',
		'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400',
	];

	// Static UI content based on Figma
	const includes = [
		{ icon: Calendar, text: '12 hours of HD video' },
		{ icon: Layout, text: '15+ Starter Templates' },
		{ icon: Infinity, text: 'Lifetime Access' },
		{ icon: Award, text: 'Certificate of Completion' },
	];

	const learnings = [
		{ title: 'Advanced Auto Layout', desc: 'Master min/max widths, wrapping, and absolute positioning to create truly responsive components.', icon: Layout, color: 'blue.500' },
		{ title: 'Variables & Tokens', desc: 'Implement semantic color tokens, spacing variables, and boolean logic for multi-theme systems.', icon: Type, color: 'orange.500' },
		{ title: 'Interactive Components', desc: 'Build complex prototypes using component variants, interactive states, and smart animate.', icon: Zap, color: 'teal.500' },
		{ title: 'Dev Handoff', desc: 'Structure files and document components to bridge the gap between design and engineering seamlessly.', icon: Code, color: 'purple.500' },
	];

	const curriculum = [
		{ title: '1. Introduction to Advanced Figma', duration: '15:20', type: 'video' },
		{ title: '2. Setting up your Workspace & Naming Conventions', duration: '22:45', type: 'document' },
		{ title: '3. Deep Dive: Auto Layout v5', duration: '45:10', type: 'video' },
	];

	return (
		<Box bg="#F7FAFE" minH="100vh">
			{/* Main Content */}
			<Box maxW="1200px" mx="auto" px={{ base: 4, md: 8 }} py={10}>
				<Grid templateColumns={{ base: '1fr', lg: '7fr 5fr' }} gap={{ base: 10, lg: 16 }}>
					
					{/* Left Column: Images & Info */}
					<Box>
						{/* Hero Image / Video */}
						<Box position="relative" borderRadius="2xl" overflow="hidden" mb={4} boxShadow="sm">
							<Image src={mainImage} alt={product.product_name} w="full" h="auto" objectFit="cover" />
							<Flex position="absolute" top="0" left="0" w="full" h="full" align="center" justify="center" bg="blackAlpha.300">
								<Flex w="64px" h="64px" bg="white" borderRadius="full" align="center" justify="center" cursor="pointer" _hover={{ transform: 'scale(1.05)' }} transition="all 0.2s">
									<Icon as={Play} boxSize={6} color="black" ml={1} />
								</Flex>
							</Flex>
						</Box>

						{/* Thumbnails */}
						<Grid templateColumns="repeat(4, 1fr)" gap={4} mb={10}>
							{thumbnails.map((thumb, idx) => (
								<Box 
									key={idx} 
									borderRadius="xl" overflow="hidden" cursor="pointer" 
									border="2px solid" borderColor={activeThumb === idx ? 'black' : 'transparent'}
									onClick={() => setActiveThumb(idx)}
									position="relative"
								>
									<Image src={thumb} alt={`Thumb ${idx}`} w="full" h="80px" objectFit="cover" />
									{idx === 3 && (
										<Flex position="absolute" top="0" left="0" w="full" h="full" bg="blackAlpha.600" align="center" justify="center">
											<Text color="white" fontWeight="700">+12</Text>
										</Flex>
									)}
								</Box>
							))}
						</Grid>

						{/* 01 Course Overview */}
						<Flex gap={4} mb={6} align="center">
							<Text fontSize="3xl" fontWeight="800" color="gray.300">01</Text>
							<Heading fontSize="2xl" fontWeight="800">Course Overview</Heading>
						</Flex>
						<VStack align="stretch" spacing={4} mb={12} color="gray.600" lineHeight="tall">
							<Text>{product.product_description}</Text>
							<Text>
								We move past the basics quickly, focusing on how to architect robust design systems using variables, advanced auto-layout techniques, and complex interactive components that mirror real code logic.
							</Text>
							<Text>
								By the end of this course, you will be building files that are not only beautiful but structurally sound, easy to hand off to developers, and ready to scale across enterprise teams.
							</Text>
						</VStack>

						{/* 02 What You'll Learn */}
						<Flex gap={4} mb={6} align="center">
							<Text fontSize="3xl" fontWeight="800" color="gray.300">02</Text>
							<Heading fontSize="2xl" fontWeight="800">What You'll Learn</Heading>
						</Flex>
						<SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} mb={12}>
							{learnings.map((item, idx) => (
								<Box key={idx} bg="white" p={6} borderRadius="2xl" boxShadow="sm" border="1px solid" borderColor="gray.100">
									<HStack align="flex-start" spacing={4}>
										<Icon as={item.icon} boxSize={6} color={item.color} mt={1} />
										<Box>
											<Text fontWeight="700" fontSize="sm" mb={2}>{item.title}</Text>
											<Text fontSize="sm" color="gray.500" lineHeight="tall">{item.desc}</Text>
										</Box>
									</HStack>
								</Box>
							))}
						</SimpleGrid>

						{/* 03 Curriculum */}
						<Flex gap={4} mb={6} align="center">
							<Text fontSize="3xl" fontWeight="800" color="gray.300">03</Text>
							<Heading fontSize="2xl" fontWeight="800">Curriculum</Heading>
						</Flex>
						<VStack align="stretch" spacing={3} mb={6}>
							{curriculum.map((item, idx) => (
								<Flex key={idx} bg="white" p={4} borderRadius="xl" border="1px solid" borderColor="gray.100" align="center" justify="space-between" cursor="pointer" _hover={{ boxShadow: 'sm' }}>
									<HStack spacing={4}>
										<Icon as={item.type === 'video' ? Play : FileText} boxSize={4} color="gray.400" />
										<Text fontWeight="500" fontSize="sm">{item.title}</Text>
									</HStack>
									<Text fontSize="sm" color="gray.500">{item.duration}</Text>
								</Flex>
							))}
						</VStack>
						<Button variant="ghost" size="sm" color="#A94F00" fontWeight="600" rightIcon={<ChevronDown size={16} />} px={0} _hover={{ bg: 'transparent', color: '#7A3600' }}>
							VIEW FULL SYLLABUS
						</Button>
					</Box>

					{/* Right Column: Checkout Card */}
					<Box position={{ lg: 'sticky' }} top={8} h="fit-content">
						<Box bg="white" p={8} borderRadius="3xl" boxShadow="xl" border="1px solid" borderColor="gray.100">
							<Heading fontSize="4xl" fontWeight="800" lineHeight={1.1} mb={4}>
								{product.product_name}
							</Heading>
							
							<HStack spacing={3} mb={6}>
								<Text fontSize="3xl" fontWeight="800" color="#A94F00">${price}</Text>
								<Text fontSize="lg" color="gray.400" textDecoration="line-through">${originalPrice}</Text>
								<Box bg="#FFF5F0" color="#A94F00" px={2} py={1} borderRadius="md" fontSize="xs" fontWeight="700">
									{discount}
								</Box>
							</HStack>

							<Text color="gray.600" mb={8} lineHeight="tall">
								{product.product_description}
							</Text>

							<VStack spacing={3} mb={8}>
								<Button 
									w="full" 
									bg="#F48031" 
									color="white" 
									h="56px" 
									borderRadius="xl" 
									fontSize="lg" 
									fontWeight="600" 
									leftIcon={<Bookmark size={20} />} 
									_hover={{ bg: '#E06B1A' }}
									onClick={() => navigate(`/dashboard/checkout/${product._id}`)}
								>
									Enroll Now
								</Button>
								<Button w="full" variant="outline" borderColor="gray.200" h="56px" borderRadius="xl" fontSize="lg" fontWeight="600" leftIcon={<Bookmark size={20} />} _hover={{ bg: 'gray.50' }}>
									Save for later
								</Button>
							</VStack>

							<Box bg="#F8F9FA" p={6} borderRadius="2xl">
								<Text fontSize="xs" fontWeight="700" color="gray.500" letterSpacing="wider" mb={4}>
									COURSE INCLUDES
								</Text>
								<VStack align="stretch" spacing={3}>
									{includes.map((item, idx) => (
										<HStack key={idx} spacing={3}>
											<Icon as={item.icon} boxSize={4} color="#A94F00" />
											<Text fontSize="sm" fontWeight="500" color="gray.700">{item.text}</Text>
										</HStack>
									))}
								</VStack>
							</Box>
						</Box>
					</Box>
				</Grid>
			</Box>
		</Box>
	);
}