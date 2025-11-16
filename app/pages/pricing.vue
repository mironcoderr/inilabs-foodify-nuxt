<template>
        <!--==============================
           PRICING PART START      
    ===============================-->
    <section class="container mt-34 md:mt-44 mb-20">
        <div class="relative">
            <img class="absolute top-10 sm:top-12 left-0 w-full -z-10 h-[220px]" src="/images/flat-background.png" alt="">
            <h2 class="text-3xl md:text-[40px]/12.5 font-bold max-w-[716px] w-full mx-auto text-center mb-3">Pick a Plan That’s<span class="text-primary"> Right for You</span></h2>
            <p class="text-lg text-paragraph text-center max-w-[716px] w-full mx-auto mb-8">So we’re saving you the hassle of hundreds of thousands of dollars and doing it all fast. But don’t worry, we’re not overcharging you.</p>
        </div>
        <div class="flex flex-wrap justify-center items-center gap-4 pb-12">
            <h3 class="text-[22px] font-semibold text-[#007FE3]">Monthly</h3>
            <label class="cursor-pointer">
                <div class="relative">
                    <input type="checkbox" id="toggle" name="" class="peer sr-only">
                    <div class="w-[60px] h-8 rounded-full bg-primary"></div>
                    <div class="w-6 h-6 rounded-full bg-white absolute left-1 top-1 peer-checked:left-2 peer-checked:translate-x-full duration-150 transition-all"></div>
                </div>
            </label>
            <h3 class="text-[22px] font-semibold text-[#007FE3]">Yearly</h3>
            <span class="text-sm font-semibold text-primary border border-primary py-1 px-2 rounded-full">20% Off</span>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div class="p-6 border border-[#EFF0F6] group hover:border-primary bg-white hover:bg-linear-to-b hover:from-[#FFF5F1] hover:to-white rounded-3xl">
                <div class="pb-6 mb-6 border-b border-dashed border-paragraph">
                    <span class="text-[22px] font-bold text-primary mb-2">Basic</span>
                    <p class="text-sm font-medium text-paragraph">Great For Small Restaurants, Food Vendors, Bar & Lounges</p>
                </div>
                <h3 class="text-[40px] font-bold leading-tight mb-6">$19/month</h3>
                <button class="w-full leading-tight text-lg font-bold py-2.5 rounded-lg text-white group-hover:shadow-grad-btn bg-linear-to-r from-primary to-secondary mb-8">Choose Plan</button>
                <ul class="flex flex-col gap-4 list-image-[url('/images/check-mark.png')] ltr:pl-6 rtl:pr-6">
                    <li class="text-base font-medium leading-tight">QR Code for Digital Menu</li>
                    <li class="text-base font-medium leading-tight">Chat Support</li>
                    <li class="text-base font-medium leading-tight">50 Menu Items</li>
                    <li class="text-base font-medium leading-tight">Unlimited Scans</li>
                    <li class="text-base font-medium leading-tight">Full access to QR Creation Tool</li>
                    <li class="text-base font-medium leading-tight">Real-time Menu Update</li>
                </ul>
            </div>
            <div class="p-6 border border-[#EFF0F6] group hover:border-primary bg-white hover:bg-linear-to-b hover:from-[#FFF5F1] hover:to-white rounded-3xl">
                <div class="pb-6 mb-6 border-b border-dashed border-paragraph">
                    <span class="text-[22px] font-bold text-primary mb-2">Regular</span>
                    <p class="text-sm font-medium text-paragraph">Great For Medium Sized Restaurants, Food Vendors, Bar & Lounges</p>
                </div>
                <h3 class="text-[40px] font-bold leading-tight mb-6">$35/month</h3>
                <button class="w-full leading-tight text-lg font-bold py-2.5 rounded-lg text-white group-hover:shadow-grad-btn bg-linear-to-r from-primary to-secondary mb-8">Choose Plan</button>
                <ul class="flex flex-col gap-4 list-image-[url('/images/check-mark.png')] ltr:pl-6 rtl:pr-6">
                    <li class="text-base font-medium leading-tight">Everything on Basic Plan</li>
                    <li class="text-base font-medium leading-tight">Dedicated Support</li>
                    <li class="text-base font-medium leading-tight">100 Menu Items</li>
                    <li class="text-base font-medium leading-tight">Integrate with POS</li>
                    <li class="text-base font-medium leading-tight">PWA Compatible</li>
                    <li class="text-base font-medium leading-tight">Sales Reports</li>
                </ul>
            </div>
            <div class="p-6 border border-[#EFF0F6] group hover:border-primary bg-white hover:bg-linear-to-b hover:from-[#FFF5F1] hover:to-white rounded-3xl">
                <div class="pb-6 mb-6 border-b border-dashed border-paragraph">
                    <span class="text-[22px] font-bold text-primary mb-2">Premium</span>
                    <p class="text-sm font-medium text-paragraph">Great For Large Sized Restaurants, Food Vendors, Bar & Lounges</p>
                </div>
                <h3 class="text-[40px] font-bold leading-tight mb-6">$49/month</h3>
                <button class="w-full leading-tight text-lg font-bold py-2.5 rounded-lg text-white group-hover:shadow-grad-btn bg-linear-to-r from-primary to-secondary mb-8 ">Choose Plan</button>
                <ul class="flex flex-col gap-4 list-image-[url('/images/check-mark.png')] ltr:pl-6 rtl:pr-6">
                    <li class="text-base font-medium leading-tight">Everything on Regular Plan</li>
                    <li class="text-base font-medium leading-tight">Dedicated Support</li>
                    <li class="text-base font-medium leading-tight">Unlimited Menu Items</li>
                    <li class="text-base font-medium leading-tight">Staff Management</li>
                    <li class="text-base font-medium leading-tight">Accept Payments Online</li>
                    <li class="text-base font-medium leading-tight">Customer & Menu Reports</li>
                </ul>
            </div>
        </div>
    </section>
    <!--==============================
           PRICING PART END     
    ===============================-->

    <!--==============================
       PRICING COMPARISON PART START      
    ===============================-->
    <section class="container mb-20">
        <h2 class="text-3xl md:text-[40px]/12.5 font-bold max-w-[716px] w-full mx-auto text-center mb-12 md:mb-16"><span class="text-primary">Feature Comparison </span>of Pricing Packages</h2>
        <div class="db-table-responsive">
            <table class="db-table">
                <thead class="db-table-head">
                    <tr class="db-table-head-tr">
                        <th class="db-table-head-th">Feature List</th>
                        <th class="db-table-head-th">
                            <h2 class="text-[22px] font-bold text-primary mb-4">Basic</h2>
                            <div class="mb-4">
                                <div class="text-[22px] font-bold">$19<small class="text-base font-normal">/month</small></div>
                            </div>
                            <button type="button" class="h-11 lg:px-0 px-4 flex items-center justify-center w-full rounded-lg cursor-pointer bg-linear-to-br from-primary to-secondary">
                                <span class="text-lg font-bold text-white text-nowrap leading-5">Choose Plan</span>
                            </button>
                        </th>
                        <th class="db-table-head-th">
                            <h2 class="text-[22px] font-bold text-primary mb-4">Regular</h2>
                            <div class="mb-4">
                                <div class="text-[22px] font-bold">$35<small class="text-base font-normal">/month</small></div>
                            </div>
                            <button type="button"
                                    class="h-11 lg:px-0 px-4 flex items-center justify-center w-full rounded-lg cursor-pointer bg-linear-to-br from-primary to-secondary">
                                    <span class="text-lg font-bold text-white text-nowrap leading-5">Choose Plan</span>
                            </button>
                        </th>
                        <th class="db-table-head-th">
                            <h2 class="text-[22px] font-bold text-primary mb-4">Premium</h2>
                            <div class="mb-4">
                                <div class="text-[22px] font-bold">$49<small class="text-base font-normal">/month</small></div>
                            </div>
                            <button type="button"
                                    class="h-11 lg:px-0 px-4 flex items-center justify-center w-full rounded-lg cursor-pointer bg-linear-to-br from-primary to-secondary">
                                    <span class="text-lg font-bold text-white text-nowrap leading-5">Choose Plan</span>
                            </button>
                        </th>
                    </tr>
                </thead>
                <tbody class="db-table-body">
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Digital menu</td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Store profile and business listing</td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Custom branding and theming</td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Customisable store URL</td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Product modifiers and customisations</td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Menu categories and groups</td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">QR code table ordering</td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Pick-up and delivery ordering</td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Order limiting for busy service periods</td>
                        <td class="db-table-body-td">
                            <i class="icon-minus-circle text-[#D9DBE9]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Guest checkout</td>
                        <td class="db-table-body-td">
                            <i class="icon-minus-circle text-[#D9DBE9]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Full control of service and order fees</td>
                        <td class="db-table-body-td">
                            <i class="icon-minus-circle text-[#D9DBE9]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Automated stock inventory controls</td>
                        <td class="db-table-body-td">
                            <i class="icon-minus-circle text-[#D9DBE9]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Sales and business performance insights</td>
                        <td class="db-table-body-td">
                            <i class="icon-minus-circle text-[#D9DBE9]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-minus-circle text-[#D9DBE9]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Facebook Pixel</td>
                        <td class="db-table-body-td">
                            <i class="icon-minus-circle text-[#D9DBE9]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-minus-circle text-[#D9DBE9]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                    <tr class="db-table-body-tr">
                        <td class="db-table-body-td font-medium">Customer marketing database</td>
                        <td class="db-table-body-td">
                            <i class="icon-minus-circle text-[#D9DBE9]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-minus-circle text-[#D9DBE9]"></i>
                        </td>
                        <td class="db-table-body-td">
                            <i class="icon-check-circle text-[#1AB759]"></i>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>
    <!--==============================
        PRICING COMPARISON PART END  
    ===============================-->
</template>
