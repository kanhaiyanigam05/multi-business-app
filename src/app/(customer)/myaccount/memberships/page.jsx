import {IdCardLanyard} from "lucide-react";

const MembershipsPage = () => {
    return (
        <div className={'px-10 py-8 flex flex-col min-h-[60vh]'}>
            <h1 className="text-xl font-bold text-gray-900 mb-4">Memberships</h1>

            {/* Tab content */}
            <div className="flex-1 flex flex-col">
                <div className="flex-1 flex flex-col items-center justify-center text-center py-20 gap-3">
                    <IdCardLanyard className={'w-16 h-16 text-gray-800'} />
                    <p className="text-base font-semibold text-gray-800">No Memberships</p>
                    <p className="text-sm text-gray-500">You aren&#39;t a part of any memberships yet. But that&#39;s OK! You can set up memberships with participating businesses to save money.</p>
                </div>
            </div>
        </div>
    );
}
export default MembershipsPage;