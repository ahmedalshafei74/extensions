export default function List() {
    return (
        <div className="w-full flex  justify-center px-[135px] pb-8">
            <div className="container max-w-[1170px] flex justify-between flex-col md:flex-row gap-4 ">
                <div>
                    <h1 className="text-[#091540] font-bold text-[34px] leading-[100%] tracking-[-1px]">Extensions List</h1>
                </div>
                <div className="flex gap-2.5">
                    <div className="bg-[#C7231A] text-white rounded-2xl px-3 py-1">ALL</div>
                    <div className="bg-white text-black rounded-2xl px-3 py-1">Active</div>
                    <div className="bg-white text-black rounded-2xl px-3 py-1">Inactive</div>
                </div>

            </div>

        </div>
    )
}