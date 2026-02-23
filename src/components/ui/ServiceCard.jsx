import Image from "next/image";
import {MapPin, Tag} from "lucide-react";
import StarRating from "@/components/ui/StarRating";
import {forwardRef} from "react";
import Link from "next/link";

const ServiceCard = forwardRef(({ item, ...props}, ref) => {
    return (
        <Link href={'/deals/' + item.title} ref={ref} className={'card pb-3'} {...props}>
            <div className={'relative'}>
                <Image src={item.image} alt={item.title} width={300} height={200} className={'object-cover w-full h-50'} />
                <div className={'absolute bottom-0 right-0 px-2 py-0.5 bg-gray-800 flex items-center justify-center'}>
                    {item.discount > 0 ? (
                        <p className={'text-white text-sm font-semibold'}>{item.discount}% OFF</p>
                    ) : item.compare_at_price > 0 ? (
                        <div className={'flex items-center gap-1 line-through text-gray-300'}>
                            <p className={'text-gray-500 text-xs font-semibold'}>${item.compare_at_price}</p>
                            <p className={'text-white text-sm font-semibold'}>${item.compare_at_price}</p>
                        </div>
                    ) : (
                        <p className={'text-white text-sm font-semibold'}>{item.price > 0 ? '$' + item.price : 'Free'}</p>
                    )}
                </div>
            </div>
            <div className={'flex items-center pt-0.5 gap-2'}>
                {item.add ? <span className={'px-1 text-xs border border-blue-700 text-blue-700 flex items-center justify-center'}>Ad</span> : null}
                {item.tag ? <Tag className={'w-4 h-4 fill-black'} /> : null}
                <h3 className={'text-lg font-medium'}>{item.title}</h3>
            </div>
            <div className={'flex items-center pt-0.5 gap-2'}>
                {item.location && (
                    <p className={'text-base font-medium'}>{item.location}</p>
                )}
                <p className={'flex items-center text-base font-medium'}><MapPin className={'w-4 h-4 fill-black'}/>{item.distance}</p>
            </div>
            {(item.averageRating && item.totalReviews) && (
                <div className={'flex items-center pt-0.5 gap-2'}>
                    <StarRating rating={item.averageRating} />
                    <p className={'text-sm'}>{`${item.averageRating} (${item.totalReviews} Review${item.averageRating > 1 ? 's' : ''})`}</p>
                </div>
            )}
        </Link>
    );
});
export default ServiceCard;