<template>
    <!--==============================
           SIGNUP PART START       
    ===============================-->
    <section class="container mt-34 md:mt-44 mb-20">
        <div class="p-6 lg:p-3 rounded-3xl shadow-form max-w-[900px] w-full mx-auto">
            <div class="grid lg:grid-cols-2 items-center">
                <div class="relative max-w-[370px] w-full h-full rounded-2xl">
                    <img class="lg:block hidden w-full h-[512px] rounded-2xl" src="/images/form.png" alt="">
                    <div class="absolute bottom-0 p-6 text-white">
                        <h5 class="text-[22px] font-bold mb-3">The smart way to manage your restaurant’s operations.</h5>
                        <p class="text-sm font-normal">Offer contactless ordering and payment options for a safer & more convenient dining experience.</p>
                    </div>
                </div>
                <form class="lg:ltr:mr-[60px] lg:rtl:ml-[60px]">
                    <h3 class="text-[22px] font-bold mb-6">Owner Information</h3>
                    <div class="mb-4">
                        <label class="text-xs capitalize mb-1 font-normal">Your Name</label>
                        <input type="text" class="w-full h-12 rounded-lg border px-4 border-[#D9DBE9]">
                    </div>
                    <div class="mb-4">
                        <label class="text-xs capitalize mb-1 font-normal">Your Email</label>
                        <input type="email" class="w-full h-12 rounded-lg border px-4 border-[#D9DBE9]">
                    </div>
                    <div class="mb-4">
                        <label class="text-xs capitalize mb-1 font-normal">Your Phone</label>
                        <input type="text" class="w-full h-12 rounded-lg border px-4 border-[#D9DBE9]">
                    </div>
                    <div class="mb-6">
                        <label class="text-xs capitalize mb-1 font-normal">Password</label>
                        <input type="text" class="w-full h-12 rounded-lg border px-4 border-[#D9DBE9]">
                    </div>
                    <button type="submit" class="w-full h-12 rounded-full text-lg font-bold text-white bg-linear-to-r from-primary to-secondary mb-4">Next</button>
                    <div class="flex items-center justify-center gap-2">
                        <span class="leading-tight text-base">Already registered?</span>
                        <a href="./login.html" class="text-base leading-tight font-bold text-primary">Login</a>
                    </div>
                </form>
            </div>
        </div>
    </section>
    <!--==============================
           SIGNUP PART END       
    ===============================-->
</template>