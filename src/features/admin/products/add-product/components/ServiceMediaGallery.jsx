import { Box, Button, Flex, Input, Text } from '@chakra-ui/react';
import React, { useState, useEffect } from 'react';
import { ImagePlus, Upload, X } from 'lucide-react';

const ServiceMediaGallery = ({
    values, onCoverImageChange, onRemoveCoverImage,
}) => {
    const [isCoverDragging, setIsCoverDragging] = useState(false);
    const [coverPreview, setCoverPreview] = useState('');

    useEffect(() => {
        if (!values.coverImage) {
            setCoverPreview('');
            return undefined;
        }
        const previewUrl = URL.createObjectURL(values.coverImage);
        setCoverPreview(previewUrl);
        return () => {
            URL.revokeObjectURL(previewUrl);
        };
    }, [values.coverImage]);

    const handleCoverDrop = (event) => {
        event.preventDefault();
        setIsCoverDragging(false);
        const file = event.dataTransfer.files?.[0];
        if (file) { onCoverImageChange(file); }
    };

    const handleCoverDragOver = (event) => {
        event.preventDefault();
        setIsCoverDragging(true);
    };

    const handleCoverDragLeave = (event) => {
        event.preventDefault();
        setIsCoverDragging(false);
    };

    const handleCoverInputChange = (event) => {
        const file = event.target.files?.[0];
        if (file) { onCoverImageChange(file); }
        event.target.value = '';
    };

    return (
        <Box bg="white" border="1px solid" borderColor="#E2E8F0" borderRadius="14px" px={{ base: 5, md: 6 }} py={{ base: 5, md: 6 }} boxShadow="0 1px 2px rgba(16, 24, 40, 0.03)">

            <Flex justify="space-between" align="center" mb="6px">
                <Text fontSize={{ base: '18px', md: '20px' }} fontWeight="700" lineHeight="1.3" color="#20252B">
                    Media Gallery
                </Text>
                <Text fontSize="10px" fontWeight="500" color="#756B66" bg="#F1F5F9" px={2} py={1} borderRadius="4px">
                    Max 5 MB per file
                </Text>
            </Flex>

            <Box mt={{ base: 5, md: 6 }}>
                <Input id="cover-image-input" type="file" display="none" accept=".jpg,.jpeg,.png,image/jpeg,image/png,image/jpg" onChange={handleCoverInputChange} />

                <Box mt="8px" position="relative" minH={{ base: '190px', md: '230px' }} border="1px dashed" borderColor={isCoverDragging ? '#FF7A2F' : '#DCE4ED'} borderRadius="8px" bg={isCoverDragging ? '#FFF9F5' : '#F8FAFC'} transition="all 0.2s ease" onDragOver={handleCoverDragOver} onDragLeave={handleCoverDragLeave} onDrop={handleCoverDrop}>
                    {coverPreview ? (
                        <Box position="absolute" inset="0" p="10px">
                            <Box position="relative" w="100%" h="100%" overflow="hidden" borderRadius="6px">
                                <Box as="img" src={coverPreview} alt="Cover preview" w="100%" h="100%" objectFit="cover" />

                                <Button position="absolute" top="8px" right="8px" size="sm" minW="32px" h="32px" p="0" borderRadius="6px" bg="white" color="#4A5568" boxShadow="0 1px 4px rgba(0,0,0,0.15)" onClick={onRemoveCoverImage} _hover={{ bg: '#FFF5F5', color: '#E53E3E' }}>
                                    <X size={16} />
                                </Button>
                            </Box>
                        </Box>
                    ) : (
                        <Flex direction="column" align="center" justify="center" minH={{ base: '190px', md: '230px' }} px={5} textAlign="center">
                            <Flex align="center" justify="center" w="38px" h="38px" borderRadius="50%" bg="#EEF2F6" color="#59636E">
                                <ImagePlus size={18} strokeWidth={1.8} />
                            </Flex>

                            <Button mt="10px" variant="unstyled" h="auto" fontSize="12px" fontWeight="600" color="#252A2F" onClick={() => document.getElementById('cover-image-input')?.click()} _hover={{ color: '#FF7A2F' }}>
                                Drag and drop showcase images
                            </Button>

                            <Text mt="3px" fontSize="10px" color="#756B66">Upload high-quality portfolio images or diagrams explaining your service process.</Text>
                            
                            <Button mt="4" size="sm" h="32px" px={4} bg="white" border="1px solid" borderColor="#DCE4ED" color="#252A2F" fontSize="11px" fontWeight="500" onClick={() => document.getElementById('cover-image-input')?.click()} _hover={{ bg: '#F8FAFC', borderColor: '#CBD5E1' }}>
                                <Upload size={14} style={{ marginRight: '6px' }} />
                                Browse Files
                            </Button>
                        </Flex>
                    )}
                </Box>
            </Box>
        </Box>
    );
};

export default ServiceMediaGallery;