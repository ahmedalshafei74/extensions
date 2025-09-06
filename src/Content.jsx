import searchweb from "./assets/Web page search.png"
import code from "./assets/Code.png"
import stopwatch from "./assets/StopwatchSpeed.png"
import jsonwizard from "./assets/JSONWizard.png"
import docs from "./assets/Docs.png"
import resize from "./assets/Resize-9.png"
import markupnotes from "./assets/markupnotes.png"
import gridinterface from "./assets/GridInterface.png"
import colorpalette from "./assets/ColorPalette.png"
import linkkk from "./assets/Link.png"
import docscan from "./assets/DocumentScan.png"
import terminal from "./assets/Terminal.png"

export default function Content() {
    return (
        <div className="flex justify-center w-full px-[135px] pb-16">
            <section className="container max-w-[1170px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                <div className="bg-white p-[20px] flex flex-col gap-[46px] rounded-2xl">
                    <div className="flex gap-4">
                        <div className="bg-[#BFD8BD] w-[60px] h-[50px] flex justify-center items-center p-2 rounded-2xl">
                            <img src={searchweb} />
                        </div>
                        <div>
                            <h4 className="text-[#091540] font-bold text-xl leading-[120%] tracking-[-0.2px]">DevLens</h4>
                            <p className=" text-[#535868] font-normal text-base leading-[140%] tracking-[-0.5px]">Quickly inspect page layouts and visualize element boundaries.</p>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            <button className=" bg-white text-[#091540] px-4 py-2 border-1 border-[#C6C6C6] rounded-full">Remove</button>
                        </div>
                        <div>
                            <label class="switch">
                                <input type="checkbox"/>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
                


                <div className="bg-white p-[20px] flex flex-col gap-[46px] rounded-2xl">
                    <div className="flex gap-4">
                        <div className="bg-[#A9D6E5] w-[60px] h-[50px] flex justify-center items-center p-2 rounded-2xl">
                            <img src={code} />
                        </div>
                        <div>
                            <h4 className="text-[#091540] font-bold text-xl leading-[120%] tracking-[-0.2px]">StyleSpy</h4>
                            <p className=" text-[#535868] font-normal text-base leading-[140%] tracking-[-0.5px]">Instantly analyze and copy CSS from any webpage element.</p>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            <button className=" bg-white text-[#091540] px-4 py-2 border-1 border-[#C6C6C6] rounded-full">Remove</button>
                        </div>
                        <div>
                            <label class="switch">
                                <input type="checkbox"/>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>


                <div className="bg-white p-[20px] flex flex-col gap-[46px] rounded-2xl">
                    <div className="flex gap-4">
                        <div className="bg-[#FFCFD2] w-[60px] h-[50px] flex justify-center items-center p-2 rounded-2xl">
                            <img src={stopwatch} />
                        </div>
                        <div>
                            <h4 className="text-[#091540] font-bold text-xl leading-[120%] tracking-[-0.2px]">SpeedBoost</h4>
                            <p className=" text-[#535868] font-normal text-base leading-[140%] tracking-[-0.5px]">Optimizes browser resource usage to accelerate page loading.</p>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            <button className=" bg-white text-[#091540] px-4 py-2 border-1 border-[#C6C6C6] rounded-full">Remove</button>
                        </div>
                        <div>
                            <label class="switch">
                                <input type="checkbox"/>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>



                <div className="bg-white p-[20px] flex flex-col gap-[46px] rounded-2xl">
                    <div className="flex gap-4">
                        <div className="bg-[#F1C0E8] w-[60px] h-[50px] flex justify-center items-center p-2 rounded-2xl">
                            <img src={jsonwizard} />
                        </div>
                        <div>
                            <h4 className="text-[#091540] font-bold text-xl leading-[120%] tracking-[-0.2px]">JSONWizard</h4>
                            <p className=" text-[#535868] font-normal text-base leading-[140%] tracking-[-0.5px]">Formats, validates, and prettifies JSON responses in-browser.</p>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            <button className=" bg-white text-[#091540] px-4 py-2 border-1 border-[#C6C6C6] rounded-full">Remove</button>
                        </div>
                        <div>
                            <label class="switch">
                                <input type="checkbox"/>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>


                <div className="bg-white p-[20px] flex flex-col gap-[46px] rounded-2xl">
                    <div className="flex gap-4">
                        <div className="bg-[#CFBAF0] w-[60px] h-[50px] flex justify-center items-center p-2 rounded-2xl">
                            <img src={docs} />
                        </div>
                        <div>
                            <h4 className="text-[#091540] font-bold text-xl leading-[120%] tracking-[-0.2px]">TabMaster Pro</h4>
                            <p className=" text-[#535868] font-normal text-base leading-[140%] tracking-[-0.5px]">Organizes browser tabs into groups and sessions.</p>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            <button className=" bg-white text-[#091540] px-4 py-2 border-1 border-[#C6C6C6] rounded-full">Remove</button>
                        </div>
                        <div>
                            <label class="switch">
                                <input type="checkbox"/>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>


                <div className="bg-white p-[20px] flex flex-col gap-[46px] rounded-2xl">
                    <div className="flex gap-4">
                        <div className="bg-[#A3C4F3] w-[60px] h-[50px] flex justify-center items-center p-2 rounded-2xl">
                            <img src={resize} />
                        </div>
                        <div>
                            <h4 className="text-[#091540] font-bold text-xl leading-[120%] tracking-[-0.2px]">ViewportBuddy</h4>
                            <p className=" text-[#535868] font-normal text-base leading-[140%] tracking-[-0.5px]">Simulates various screen resolutions directly within the browser.</p>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            <button className=" bg-white text-[#091540] px-4 py-2 border-1 border-[#C6C6C6] rounded-full">Remove</button>
                        </div>
                        <div>
                            <label class="switch">
                                <input type="checkbox"/>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>


                <div className="bg-white p-[20px] flex flex-col gap-[46px] rounded-2xl">
                    <div className="flex gap-4">
                        <div className="bg-[#90DBF4] w-[60px] h-[50px] flex justify-center items-center p-2 rounded-2xl">
                            <img src={markupnotes} />
                        </div>
                        <div>
                            <h4 className="text-[#091540] font-bold text-xl leading-[120%] tracking-[-0.2px]">Markup Notes</h4>
                            <p className=" text-[#535868] font-normal text-base leading-[140%] tracking-[-0.5px]">Enables annotation and notes directly onto webpages for collaborative debugging.</p>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            <button className=" bg-white text-[#091540] px-4 py-2 border-1 border-[#C6C6C6] rounded-full">Remove</button>
                        </div>
                        <div>
                            <label class="switch">
                                <input type="checkbox"/>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>


                <div className="bg-white p-[20px] flex flex-col gap-[46px] rounded-2xl">
                    <div className="flex gap-4">
                        <div className="bg-[#B8B8FF] w-[60px] h-[50px] flex justify-center items-center p-2 rounded-2xl">
                            <img src={gridinterface} />
                        </div>
                        <div>
                            <h4 className="text-[#091540] font-bold text-xl leading-[120%] tracking-[-0.2px]">GridGuides</h4>
                            <p className=" text-[#535868] font-normal text-base leading-[140%] tracking-[-0.5px]">Overlay customizable grids and alignment guides on any webpage.</p>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            <button className=" bg-white text-[#091540] px-4 py-2 border-1 border-[#C6C6C6] rounded-full">Remove</button>
                        </div>
                        <div>
                            <label class="switch">
                                <input type="checkbox"/>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>


                <div className="bg-white p-[20px] flex flex-col gap-[46px] rounded-2xl">
                    <div className="flex gap-4">
                        <div className="bg-[#98F5E1] w-[60px] h-[50px] flex justify-center items-center p-2 rounded-2xl">
                            <img src={colorpalette} />
                        </div>
                        <div>
                            <h4 className="text-[#091540] font-bold text-xl leading-[120%] tracking-[-0.2px]">Palette Picker</h4>
                            <p className=" text-[#535868] font-normal text-base leading-[140%] tracking-[-0.5px]">Instantly extracts color palettes from any webpage.</p>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            <button className=" bg-white text-[#091540] px-4 py-2 border-1 border-[#C6C6C6] rounded-full">Remove</button>
                        </div>
                        <div>
                            <label class="switch">
                                <input type="checkbox"/>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>


                <div className="bg-white p-[20px] flex flex-col gap-[46px] rounded-2xl">
                    <div className="flex gap-4">
                        <div className="bg-[#FFD8BE] w-[60px] h-[50px] flex justify-center items-center p-2 rounded-2xl">
                            <img src={linkkk} />
                        </div>
                        <div>
                            <h4 className="text-[#091540] font-bold text-xl leading-[120%] tracking-[-0.2px]">LinkChecker</h4>
                            <p className=" text-[#535868] font-normal text-base leading-[140%] tracking-[-0.5px]">Scans and highlights broken links on any page.</p>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            <button className=" bg-white text-[#091540] px-4 py-2 border-1 border-[#C6C6C6] rounded-full">Remove</button>
                        </div>
                        <div>
                            <label class="switch">
                                <input type="checkbox"/>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>


                <div className="bg-white p-[20px] flex flex-col gap-[46px] rounded-2xl">
                    <div className="flex gap-4">
                        <div className="bg-[#8EECF5] w-[60px] h-[50px] flex justify-center items-center p-2 rounded-2xl">
                            <img src={docscan} />
                        </div>
                        <div>
                            <h4 className="text-[#091540] font-bold text-xl leading-[120%] tracking-[-0.2px]">DOM Snapshot</h4>
                            <p className=" text-[#535868] font-normal text-base leading-[140%] tracking-[-0.5px]">Capture and export DOM structures quickly.</p>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            <button className=" bg-white text-[#091540] px-4 py-2 border-1 border-[#C6C6C6] rounded-full">Remove</button>
                        </div>
                        <div>
                            <label class="switch">
                                <input type="checkbox"/>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>



                <div className="bg-white p-[20px] flex flex-col gap-[46px] rounded-2xl">
                    <div className="flex gap-4">
                        <div className="bg-[#B9FBC0] w-[60px] h-[50px] flex justify-center items-center p-2 rounded-2xl">
                            <img src={terminal} />
                        </div>
                        <div>
                            <h4 className="text-[#091540] font-bold text-xl leading-[120%] tracking-[-0.2px]">ConsolePlus</h4>
                            <p className=" text-[#535868] font-normal text-base leading-[140%] tracking-[-0.5px]">Enhanced developer console with advanced filtering and logging.</p>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            <button className=" bg-white text-[#091540] px-4 py-2 border-1 border-[#C6C6C6] rounded-full">Remove</button>
                        </div>
                        <div>
                            <label class="switch">
                                <input type="checkbox"/>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
                

            </section>

        </div>
    )
}