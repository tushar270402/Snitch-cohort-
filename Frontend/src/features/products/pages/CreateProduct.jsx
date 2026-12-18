import { useEffect, useRef, useState } from 'react';
import { useProduct } from '../hooks/useProduct';
import {  useNavigate } from 'react-router';

const MAX_IMAGES = 7;
const CURRENCIES = [
    { code: 'INR', label: 'INR (₹)' },
    { code: 'USD', label: 'USD ($)' },
    { code: 'EUR', label: 'EUR (€)' },
    { code: 'GBP', label: 'GBP (£)' }
];

const CreateProduct = () => {
    const navigate = useNavigate()
    const { handleCreateProduct } = useProduct();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priceAmount: '',
        priceCurrency: 'INR'
    });
    const [images, setImages] = useState([]);
    const [imageError, setImageError] = useState('');
    const [submitError, setSubmitError] = useState('');
    const [submitSuccess, setSubmitSuccess] = useState('');
    const [isDragging, setIsDragging] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fileInputRef = useRef(null);
    const imagesRef = useRef(images);

    useEffect(() => {
        imagesRef.current = images;
    }, [images]);

    useEffect(() => {
        return () => {
            imagesRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
        };
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (submitError) setSubmitError('');
        if (submitSuccess) setSubmitSuccess('');
    };

    const addFiles = (fileList) => {
        const incoming = Array.from(fileList || []).filter((file) =>
            file.type.startsWith('image/')
        );

        if (incoming.length === 0) return;

        setImages((prev) => {
            const remainingSlots = MAX_IMAGES - prev.length;

            if (remainingSlots <= 0) {
                setImageError(`Maximum ${MAX_IMAGES} images allowed.`);
                return prev;
            }

            if (incoming.length > remainingSlots) {
                setImageError(
                    `Only ${remainingSlots} more ${remainingSlots === 1 ? 'image' : 'images'} can be added (max ${MAX_IMAGES}).`
                );
            } else {
                setImageError('');
            }

            const accepted = incoming.slice(0, remainingSlots).map((file) => ({
                id: `${file.name}-${file.size}-${crypto.randomUUID()}`,
                file,
                previewUrl: URL.createObjectURL(file)
            }));

            return [...prev, ...accepted];
        });

        if (submitError) setSubmitError('');
        if (submitSuccess) setSubmitSuccess('');
    };

    const handleFileInputChange = (e) => {
        addFiles(e.target.files);
        e.target.value = '';
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        addFiles(e.dataTransfer.files);
    };

    const handleRemoveImage = (id) => {
        setImages((prev) => {
            const target = prev.find((item) => item.id === id);
            if (target) URL.revokeObjectURL(target.previewUrl);
            return prev.filter((item) => item.id !== id);
        });
        setImageError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitError('');
        setSubmitSuccess('');

        if (images.length === 0) {
            setImageError('Please upload at least 1 product image.');
            return;
        }

        const payload = new FormData();
        payload.append('title', formData.title.trim());
        payload.append('description', formData.description.trim());
        payload.append('priceAmount', formData.priceAmount);
        payload.append('priceCurrency', formData.priceCurrency);
        images.forEach((item) => {
            payload.append('images', item.file);
        });

        setIsSubmitting(true);
        try {
            await handleCreateProduct(payload);
            setSubmitSuccess('Product published to your catalog.');
            images.forEach((item) => URL.revokeObjectURL(item.previewUrl));
            setImages([]);
            setFormData({
                title: '',
                description: '',
                priceAmount: '',
                priceCurrency: 'INR'
            });
        } catch (err) {
            setSubmitError(
                err?.response?.data?.message ||
                err?.message ||
                'Could not create product. Please try again.'
            );
        } finally {
            setIsSubmitting(false);
            navigate("/")
        }
    };

    const inputStyle = {
        color: '#1b1c1a',
        borderBottom: '1px solid #d0c5b5',
        fontFamily: "'Inter', sans-serif"
    };

    const handleFocus = (e) => {
        e.target.style.borderBottomColor = '#C9A96E';
    };

    const handleBlur = (e) => {
        e.target.style.borderBottomColor = '#d0c5b5';
    };

    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap"
                rel="stylesheet"
            />

            <div
                className="min-h-dvh selection:bg-[#C9A96E]/30 flex flex-col"
                style={{ backgroundColor: '#fbf9f6', fontFamily: "'Inter', sans-serif" }}
            >
                {/* Top Minimal Studio Bar */}
                <header
                    className="w-full px-6 sm:px-10 lg:px-16 py-5 flex items-center justify-between border-b"
                    style={{ borderColor: '#e4e2df' }}
                >
                    <span
                        className="text-sm font-medium tracking-[0.35em] uppercase"
                        style={{ fontFamily: "'Cormorant Garamond', serif", color: '#C9A96E' }}
                    >
                        Snitch.
                    </span>
                    <span
                        className="text-[10px] uppercase tracking-[0.22em] font-medium"
                        style={{ color: '#7A6E63' }}
                    >
                        Seller Studio
                    </span>
                </header>

                {/* Main Content */}
                <main className="flex-1 w-full max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 py-8 lg:py-12 flex flex-col justify-center">
                    {/* Page Heading */}
                    <div className="mb-8 lg:mb-10">
                        <p
                            className="text-[10px] uppercase tracking-[0.22em] mb-2 font-medium"
                            style={{ color: '#C9A96E' }}
                        >
                            Catalog Management
                        </p>
                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                            <h1
                                className="text-3xl sm:text-4xl xl:text-[2.75rem] font-light leading-[1.1]"
                                style={{ fontFamily: "'Cormorant Garamond', serif", color: '#1b1c1a' }}
                            >
                                Add New Piece
                            </h1>
                            <p className="text-xs font-light" style={{ color: '#7A6E63' }}>
                                Complete the product details and upload up to {MAX_IMAGES} editorial images.
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                    >
                        {/* Left Column: Product Details */}
                        <div className="lg:col-span-7 flex flex-col gap-6">
                            {/* Title */}
                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="product-title"
                                    className="text-[10px] uppercase tracking-[0.18em] font-medium"
                                    style={{ color: '#7A6E63' }}
                                >
                                    Product Title
                                </label>
                                <input
                                    id="product-title"
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. Oversized Linen Resort Shirt"
                                    className="w-full bg-transparent outline-none py-2.5 text-sm transition-colors duration-300 placeholder:text-[#B5ADA3]"
                                    style={inputStyle}
                                    onFocus={handleFocus}
                                    onBlur={handleBlur}
                                />
                            </div>

                            {/* Description */}
                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="product-description"
                                    className="text-[10px] uppercase tracking-[0.18em] font-medium"
                                    style={{ color: '#7A6E63' }}
                                >
                                    Description
                                </label>
                                <textarea
                                    id="product-description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    placeholder="Fabric composition, fit silhouette, care notes, and styling details..."
                                    className="w-full bg-transparent outline-none py-2.5 text-sm transition-colors duration-300 resize-none leading-relaxed placeholder:text-[#B5ADA3]"
                                    style={inputStyle}
                                    onFocus={handleFocus}
                                    onBlur={handleBlur}
                                />
                            </div>

                            {/* Price Amount & Currency */}
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
                                <div className="sm:col-span-7 flex flex-col gap-1.5">
                                    <label
                                        htmlFor="product-amount"
                                        className="text-[10px] uppercase tracking-[0.18em] font-medium"
                                        style={{ color: '#7A6E63' }}
                                    >
                                        Price Amount
                                    </label>
                                    <input
                                        id="product-amount"
                                        type="number"
                                        name="priceAmount"
                                        value={formData.priceAmount}
                                        onChange={handleChange}
                                        required
                                        min="0"
                                        step="0.01"
                                        placeholder="2499"
                                        className="w-full bg-transparent outline-none py-2.5 text-sm transition-colors duration-300 placeholder:text-[#B5ADA3]"
                                        style={inputStyle}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                    />
                                </div>

                                <div className="sm:col-span-5 flex flex-col gap-1.5">
                                    <label
                                        htmlFor="product-currency"
                                        className="text-[10px] uppercase tracking-[0.18em] font-medium"
                                        style={{ color: '#7A6E63' }}
                                    >
                                        Currency
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="product-currency"
                                            name="priceCurrency"
                                            value={formData.priceCurrency}
                                            onChange={handleChange}
                                            className="w-full bg-transparent outline-none py-2.5 pr-6 text-sm transition-colors duration-300 appearance-none cursor-pointer"
                                            style={inputStyle}
                                            onFocus={handleFocus}
                                            onBlur={handleBlur}
                                        >
                                            {CURRENCIES.map((currency) => (
                                                <option
                                                    key={currency.code}
                                                    value={currency.code}
                                                    style={{ backgroundColor: '#fbf9f6', color: '#1b1c1a' }}
                                                >
                                                    {currency.label}
                                                </option>
                                            ))}
                                        </select>
                                        <svg
                                            className="w-3.5 h-3.5 pointer-events-none absolute right-1 top-1/2 -translate-y-1/2"
                                            viewBox="0 0 16 16"
                                            fill="none"
                                            aria-hidden="true"
                                        >
                                            <path
                                                d="M4 6l4 4 4-4"
                                                stroke="#7A6E63"
                                                strokeWidth="1.25"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Product Images (Up to 7) */}
                        <div className="lg:col-span-5 flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <span
                                    className="text-[10px] uppercase tracking-[0.18em] font-medium"
                                    style={{ color: '#7A6E63' }}
                                >
                                    Product Imagery
                                </span>
                                <span
                                    className="text-[10px] uppercase tracking-[0.18em] font-medium"
                                    style={{ color: images.length > 0 ? '#C9A96E' : '#B5ADA3' }}
                                >
                                    {images.length} / {MAX_IMAGES} Images
                                </span>
                            </div>

                            {/* Upload Dropzone */}
                            <div
                                role="button"
                                tabIndex={images.length >= MAX_IMAGES ? -1 : 0}
                                aria-disabled={images.length >= MAX_IMAGES}
                                onClick={() => {
                                    if (images.length < MAX_IMAGES) {
                                        fileInputRef.current?.click();
                                    }
                                }}
                                onKeyDown={(e) => {
                                    if (
                                        (e.key === 'Enter' || e.key === ' ') &&
                                        images.length < MAX_IMAGES
                                    ) {
                                        e.preventDefault();
                                        fileInputRef.current?.click();
                                    }
                                }}
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    if (images.length < MAX_IMAGES) setIsDragging(true);
                                }}
                                onDragLeave={() => setIsDragging(false)}
                                onDrop={handleDrop}
                                className={`border border-dashed p-6 text-center transition-all duration-300 ${
                                    images.length >= MAX_IMAGES
                                        ? 'opacity-55 cursor-not-allowed'
                                        : 'cursor-pointer'
                                }`}
                                style={{
                                    backgroundColor: isDragging ? '#f5f3f0' : 'rgba(245, 243, 240, 0.55)',
                                    borderColor: isDragging ? '#C9A96E' : '#d0c5b5'
                                }}
                            >
                                <input
                                    ref={fileInputRef}
                                    id="product-images"
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={handleFileInputChange}
                                    disabled={images.length >= MAX_IMAGES}
                                    className="sr-only"
                                />
                                <div className="flex flex-col items-center gap-2">
                                    <svg
                                        className="w-5 h-5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2"
                                            stroke="#C9A96E"
                                            strokeWidth="1.35"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    <p className="text-xs font-medium tracking-wide" style={{ color: '#1b1c1a' }}>
                                        {images.length >= MAX_IMAGES
                                            ? 'Maximum 7 images reached'
                                            : 'Click or drag images here'}
                                    </p>
                                    <p className="text-[11px] font-light" style={{ color: '#7A6E63' }}>
                                        JPG, PNG or WEBP · Up to {MAX_IMAGES} photos
                                    </p>
                                </div>
                            </div>

                            {imageError && (
                                <p className="text-xs" style={{ color: '#9f3a38' }}>
                                    {imageError}
                                </p>
                            )}

                            {/* Selected Image Previews */}
                            {images.length > 0 && (
                                <div className="grid grid-cols-4 gap-2.5">
                                    {images.map((item, index) => (
                                        <div
                                            key={item.id}
                                            className="relative aspect-[3/4] overflow-hidden border group"
                                            style={{ borderColor: '#e4e2df', backgroundColor: '#f5f3f0' }}
                                        >
                                            <img
                                                src={item.previewUrl}
                                                alt={`Product preview ${index + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                            {index === 0 && (
                                                <span
                                                    className="absolute bottom-1 left-1 px-1.5 py-0.5 text-[8px] uppercase tracking-[0.15em] font-medium"
                                                    style={{ backgroundColor: 'rgba(27,28,26,0.82)', color: '#fbf9f6' }}
                                                >
                                                    Cover
                                                </span>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveImage(item.id)}
                                                aria-label={`Remove image ${index + 1}`}
                                                className="absolute top-1 right-1 w-5 h-5 flex items-center justify-center text-[11px] transition-opacity duration-200 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 cursor-pointer"
                                                style={{ backgroundColor: '#1b1c1a', color: '#fbf9f6' }}
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Feedback Messages */}
                            {submitError && (
                                <p className="text-xs" style={{ color: '#9f3a38' }}>
                                    {submitError}
                                </p>
                            )}
                            {submitSuccess && (
                                <p className="text-xs" style={{ color: '#7A6E63' }}>
                                    {submitSuccess}
                                </p>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3.5 text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-300 mt-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                                style={{
                                    backgroundColor: '#1b1c1a',
                                    color: '#fbf9f6',
                                    fontFamily: "'Inter', sans-serif"
                                }}
                                onMouseEnter={(e) => {
                                    if (!isSubmitting) {
                                        e.currentTarget.style.backgroundColor = '#C9A96E';
                                        e.currentTarget.style.color = '#1b1c1a';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#1b1c1a';
                                    e.currentTarget.style.color = '#fbf9f6';
                                }}
                            >
                                {isSubmitting ? 'Publishing...' : 'Publish Product'}
                            </button>
                        </div>
                    </form>
                </main>
            </div>
        </>
    );
};

export default CreateProduct;
