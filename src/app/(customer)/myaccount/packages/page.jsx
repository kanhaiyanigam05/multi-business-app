import {Package} from "lucide-react";

const PackagesPage = () => {
    return (
        <div className={'px-10 py-8 flex flex-col min-h-[60vh]'}>
            <h1 className="text-xl font-bold text-gray-900 mb-4">Products</h1>

            {/* Tab content */}
            <div className="flex-1 flex flex-col">
                <div className="flex-1 flex flex-col items-center justify-center text-center py-20 gap-3">
                    <Package className={'w-16 h-16 text-gray-800'} />
                    <p className="text-base font-semibold text-gray-800">No Products</p>
                    <p className="text-sm text-gray-500">You have not purchased any products. Order products now and track pending orders here.</p>
                </div>
            </div>
        </div>
    );
}
export default PackagesPage;