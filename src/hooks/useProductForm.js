import { useState, useCallback } from 'react';
import { useCreateProductMutation } from '../features/admin/products/add-product/store/addProductApi';
const initialFormState = {
    productType: 'digital',
    name: '',
    description: '',
    price: '',
    compareAtPrice: '',
    coverImage: null,
    digitalAsset: null,
    galleryImages: [],
    pricingModel: 'fixed',
    bookingUrl: '',
    deliveryTimeline: 'instant',
    locationFormat: 'remote',
    sku: '',
    barcode: '',
    weight: '',
    weightUnit: 'kg',
    length: '',
    width: '',
    height: '',
    shippingRateType: 'calculated',
    category: '',
    liveStorefrontPreview: false,
    publishStatus: true,
};

const useProductForm = (initialType = 'digital') => {
    const [formData, setFormData] = useState({
        ...initialFormState,
        productType: initialType,
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [createProduct] = useCreateProductMutation();

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }, []);

    const handleToggleChange = useCallback((e) => {
        const { name, checked } = e.target;
        setFormData((prev) => ({ ...prev, [name]: checked }));
    }, []);

    const handleProductTypeChange = useCallback((type) => {
        setFormData((prev) => ({
            ...prev,
            productType: type,
            coverImage: null,
            digitalAsset: null,
            galleryImages: [],
        }));
    }, []);

    const handleCoverImageChange = useCallback((file) => {
        setFormData((prev) => ({ ...prev, coverImage: file }));
    }, []);

    const handleRemoveCoverImage = useCallback(() => {
        setFormData((prev) => ({ ...prev, coverImage: null }));
    }, []);

    const handleDigitalAssetChange = useCallback((file) => {
        setFormData((prev) => ({ ...prev, digitalAsset: file }));
    }, []);

    const handleRemoveDigitalAsset = useCallback(() => {
        setFormData((prev) => ({ ...prev, digitalAsset: null }));
    }, []);

    const handleGalleryImagesChange = useCallback((files) => {
        setFormData((prev) => ({
            ...prev,
            galleryImages: [...prev.galleryImages, ...files],
        }));
    }, []);

    const handleRemoveGalleryImage = useCallback((index) => {
        setFormData((prev) => ({
            ...prev,
            galleryImages: prev.galleryImages.filter((_, i) => i !== index),
        }));
    }, []);

    const submitProduct = async (isDraft = false) => {
        setIsSubmitting(isDraft ? 'draft' : 'publish');
        try {
            const data = new FormData();
            
            Object.keys(formData).forEach((key) => {
                if (
                    key !== 'coverImage' &&
                    key !== 'digitalAsset' &&
                    key !== 'galleryImages' &&
                    formData[key] !== null &&
                    formData[key] !== undefined
                ) {
                    data.append(key, formData[key]);
                }
            });

            if (formData.coverImage) {
                data.append('cover_image', formData.coverImage);
            }
            if (formData.digitalAsset && formData.productType === 'digital') {
                data.append('digital_asset_file', formData.digitalAsset);
            }
            
            if (formData.productType === 'physical' && !formData.coverImage && formData.galleryImages.length > 0) {
                data.append('cover_image', formData.galleryImages[0]);
            }

            await createProduct(data).unwrap();
            
            setFormData(initialFormState);
        } catch (error) {
            console.error('Failed to create product:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleSaveDraft = () => submitProduct(true);
    const handlePublish = () => submitProduct(false);

    const resetForm = useCallback(() => {
        setFormData(initialFormState);
    }, []);

    return {
        formData,
        isSubmitting,
        handleChange,
        handleProductTypeChange,
        handleToggleChange,
        handleCoverImageChange,
        handleRemoveCoverImage,
        handleDigitalAssetChange,
        handleRemoveDigitalAsset,
        handleGalleryImagesChange,
        handleRemoveGalleryImage,
        handleSaveDraft,
        handlePublish,
        resetForm,
    };
};

export default useProductForm;