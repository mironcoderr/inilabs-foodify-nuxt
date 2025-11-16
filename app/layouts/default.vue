<template>
    <!--==============================
            HEADER PART START       
    ===============================-->
    <header class="fixed top-5 lg:top-8 w-full z-10 header px-4">
        <span class="bg-primary h-54 w-8 absolute -rotate-45 -top-24 left-12 blur-[72px]"></span>
        <span class="bg-primary h-54 w-8 absolute rotate-45 -top-24 right-12 blur-[72px]"></span>
        <div class="container max-w-[949px]! p-3 border border-[#FFE5DC] bg-white rounded-full transition-all duration-500 header-content">
            <nav class="flex justify-between items-center">
                <a class="ms-3" href="#">
                    <img class="w-auto h-9" src="/images/logo.png" alt="">
                </a>
                <div class="dropdown-group relative">
                    <button class="dropdown-btn lg:hidden block w-12 h-12 rounded-full bg-primary"><i class="icon-category text-2xl text-white"></i> </button>
                    <ul class="dropdown-list lg:static absolute right-0 top-15 lg:backdrop-blur-none backdrop-blur-[10px] bg-white/80 lg:bg-transparent lg:w-auto lg:shadow-none shadow-dropdown lg:rounded-none rounded-3xl w-[302px] hidden p-6 lg:p-0 lg:flex lg:flex-row flex-col gap-2 items-center text-base font-medium">
                        <li class="hover:text-primary px-6 lg:px-4 py-3"><a href="">Home</a></li>
                        <li class="hover:text-primary px-6 lg:px-4 py-3"><a href="">Pricing</a></li>
                        <li class="hover:text-primary px-6 lg:px-4 py-3"><a href="">Blogs</a></li>
                        <li class="hover:text-primary px-6 lg:px-4 py-3"><a href="">About</a></li>
                        <li class="hover:text-primary px-6 lg:px-4 py-3"><a href="">Contact Us</a></li>
                        <div class="lg:hidden block w-full h-px bg-[#D9DBE9] mt-3 mb-6"></div>
                        <button class="block lg:hidden w-full px-5 h-12 bg-linear-to-r from-primary to-secondary rounded-full font-bold text-base text-white shadow-gradient">Start Free Trial</button>
                    </ul> 
                </div>
                <button class="lg:block hidden px-5 h-12 bg-linear-to-r from-primary to-secondary rounded-full font-bold text-base text-white shadow-gradient">Start Free Trial</button>
            </nav>
        </div>
    </header>
    <!--==============================
            HEADER PART END       
    ===============================-->

    <NuxtPage />

    <!--==============================
            FOOTER PART START       
    ===============================-->
    <section class="bg-linear-to-tr from-primary to-secondary pt-2 rounded-t-2xl">
        <div class="bg-white rounded-t-xl">
            <div class="container">
                <div class="flex md:flex-row flex-col gap-6 justify-between items-center py-12 border-b border-[#D9DBE9] mb-8">
                    <div>
                        <h2 class="text-2xl font-bold mb-4 text-center">Ready to Power Your Restaurant with Foodify?</h2>
                        <p class="text-base font-normal leading-tight text-center">Join restaurants already growing with Foodify. Get started in minutes.</p>
                    </div>
                    <button class="px-5 h-12 bg-linear-to-r from-primary to-secondary rounded-full font-bold text-base text-white shadow-gradient">Start Free Trial</button>
                </div>
                <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-y-12 pb-12 lg:pb-20">
                    <div class="flex flex-col justify-between gap-5">
                        <div>
                            <img class="h-9 mb-4" src="/images/logo.png" alt="">
                            <span class="text-sm">© Copyright 2024 FoodScan</span>
                        </div>
                        <div>
                            <p class="text-sm font-medium mb-3">Follow us on</p>
                            <div class="flex gap-3 items-center">
                                <i class="icon-fill-facebook text-[32px] text-secondary"></i>
                                <i class="icon-fill-linkedin text-[32px] text-secondary"></i>
                                <i class="icon-fill-instagram text-[32px] text-secondary"></i>
                                <i class="icon-fill-youtube text-[32px] text-secondary"></i>
                            </div>
                        </div>
                    </div>
                    <ul class="flex flex-col lg:mx-auto gap-5">
                        <li class="leading-tight text-base"><a href="#">Features</a></li>
                        <li class="leading-tight text-base"><a href="#">How it works</a></li>
                        <li class="leading-tight text-base"><a href="#">FAQ’s</a></li>
                        <li class="leading-tight text-base"><a href="#">Pricing</a></li>
                        <li class="leading-tight text-base"><a href="#">Blogs</a></li>
                    </ul>
                    <ul class="flex flex-col gap-5">
                        <li class="leading-tight text-base"><a href="#">About us</a></li>
                        <li class="leading-tight text-base"><a href="#">Contact us</a></li>
                        <li class="leading-tight text-base"><a href="#">Terms & condition</a></li>
                        <li class="leading-tight text-base"><a href="#">Privacy policy</a></li>
                    </ul>
                    <ul class="flex flex-col gap-5">
                        <li class="flex items-start gap-3"> <i class="icon-line-location text-2xl"></i> <span>Avenue-1, Road:1, House:18 Mirpur-2, Dhaka</span></li>
                        <li class="flex items-start gap-3"> <i class="icon-call-calling text-2xl"></i> <span>01365489654</span></li>
                        <li class="flex items-start gap-3"> <i class="icon-line-email text-2xl"></i> <span>Support@foodscan.com</span></li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
    <!--==============================
            FOOTER PART END       
    ===============================-->
</template>