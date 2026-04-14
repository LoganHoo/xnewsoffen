export default function AdBannerPlaceholder({ className = '', format = 'auto' }: { className?: string; format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical' }) {
  const formatClasses = {
    auto: 'w-full h-[250px]',
    rectangle: 'w-[300px] h-[250px]',
    horizontal: 'w-[728px] h-[90px]',
    vertical: 'w-[160px] h-[600px]',
  };

  return (
    <div className={`ad-placeholder ${className} ${formatClasses[format]} bg-gray-100 rounded flex items-center justify-center text-gray-400 text-sm`}>
      <span>Advertisement</span>
    </div>
  );
}
