<script setup>
import { ref, computed } from 'vue'
const socials = [
    { icon: 'mdi-instagram', label: 'Instagram', url: 'https://www.instagram.com/HavenFinds' },
    { icon: 'mdi-twitter', label: 'Twitter', url: 'https://twitter.com/HavenFinds' },
    { icon: 'mdi-facebook', label: 'Facebook', url: 'https://www.facebook.com/HavenFinds' },
    { icon: 'mdi-tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@HavenFinds' },
]

// Quick links: each has its own icon
const quickLinks = [
    { icon: 'mdi-information-outline', text: 'About Us', to: '/about' },
    { icon: 'mdi-home-plus-outline', text: 'New Arrivals', to: '/properties' },
]
</script>

<template>
    <v-container fluid class="pa-0">

        <!-- Hero carousel: original image paths retained -->
        <v-container max-width="100%">
            <v-row>
                <v-col>
                    <v-carousel cycle hide-delimiters prev-icon="mdi-chevron-left" next-icon="mdi-chevron-right">
                        <v-carousel-item src="/Images2/carousel1.jpg" cover>
                            <div class="d-flex flex-column justify-center fill-height px-8 px-md-16">
                                <h1 class="text-h3 text-white font-weight-bold">A place you can call home</h1>
                                <p class="text-h6 text-white mt-3 mb-6">
                                   A stylish apartment offering comfortable living spaces in a convenient location.
                                </p>
                                <div>
                                   <v-btn color="primary" size="large" rounded="pill" class="mr-3" to="/properties" prepend-icon="mdi-home-search">Buy Now</v-btn>
                                   <v-btn color="white" variant="outlined" size="large" rounded="pill" to="/properties" prepend-icon="mdi-compass-outline">Explore Properties</v-btn>
                                </div>
                            </div>
                        </v-carousel-item>

                        <v-carousel-item src="/Images2/carousel2.jpg" cover>
                            <div class="d-flex flex-column justify-center fill-height px-8 px-md-16">
                                <h2 class="text-h3 text-white font-weight-bold">A Little Sparkle, Every Day</h2>
                                <p class="text-h6 text-white mt-3">Find properties for every moment.</p>
                            </div>
                        </v-carousel-item>

                        <v-carousel-item src="/Images2/carousel3.jpg" cover>
                            <div class="d-flex flex-column justify-center fill-height px-8 px-md-16">
                                <h2 class="text-h3 text-white font-weight-bold">Make It Your Home</h2>
                                <p class="text-h6 text-white mt-3">Discover places that reflect your style.</p>
                            </div>
                        </v-carousel-item>

                        <v-carousel-item src="/Images3/carousel6.jpg" cover>
                            <div class="d-flex flex-column justify-center fill-height px-8 px-md-16">
                                <h2 class="text-h3 text-white font-weight-bold">Little Luxuries, Big Moments</h2>
                                <p class="text-h6 text-white mt-3">A special touch for everyday style.</p>
                            </div>
                        </v-carousel-item>
                    </v-carousel>
                </v-col>
            </v-row>
        </v-container>

        <!-- Benefits -->
        <v-container max-width="100%">
            <v-row>
                <v-col cols="6" md="3" class="text-center">
                    <v-avatar color="primary" variant="tonal" size="64"><v-icon size="32">mdi-home-city-outline</v-icon></v-avatar>
                    <h3 class="text-subtitle-1 font-weight-bold mt-2">Good properties</h3>
                    <p class="text-caption">From the comfort of your place</p>
                </v-col>
                <v-col cols="6" md="3" class="text-center">
                    <v-avatar color="primary" variant="tonal" size="64"><v-icon size="32">mdi-check-decagram-outline</v-icon></v-avatar>
                    <h3 class="text-subtitle-1 font-weight-bold mt-2">Quality Properties</h3>
                    <p class="text-caption">Carefully picked for you</p>
                </v-col>
                <v-col cols="6" md="3" class="text-center">
                    <v-avatar color="primary" variant="tonal" size="64"><v-icon size="32">mdi-shield-lock-outline</v-icon></v-avatar>
                    <h3 class="text-subtitle-1 font-weight-bold mt-2">Secure Buying</h3>
                    <p class="text-caption">Easy and safe checkout</p>
                </v-col>
                <v-col cols="6" md="3" class="text-center">
                    <v-avatar color="primary" variant="tonal" size="64"><v-icon size="32">mdi-headset</v-icon></v-avatar>
                    <h3 class="text-subtitle-1 font-weight-bold mt-2">Friendly Support</h3>
                    <p class="text-caption">Here when you need us</p>
                </v-col>
            </v-row>
        </v-container>

        <!-- About us -->
        <v-container max-width="100%">
            <v-row>
                <v-col>
                    <v-card align="center" rounded="xl" elevation="6" border class="pa-6">
                        <v-icon color="primary" size="48">mdi-home-heart</v-icon>
                        <v-card-title class="text-h4 font-weight-bold text-wrap">Welcome to HavenFinds Properties</v-card-title>
                        <v-divider color="primary" thickness="4" length="70" class="mx-auto my-3" />
                        <v-card-text class="text-body-large mx-auto">
                            Explore this property in a convenient location, offering great potential and value.
                            Whether you are looking for a comfortable place to call home or land to build your dream property,
                             this listing provides an opportunity to find a space that suits your needs and plans. Discover the possibilities with HavenFinds.
                        </v-card-text>
                        <v-card-text class="text-body-large mx-auto">
                            Explore our collection and find your next favourite piece of property.
                             A well-designed home with convenient spaces and a peaceful environment.
                        </v-card-text>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>

        <!-- Properties categories: original image paths retained -->
        <v-container max-width="100%">
            <div class="text-center mb-6">
                <h2 class="text-h4 font-weight-bold">
                    <v-icon color="primary" class="mr-2">mdi-view-grid-outline</v-icon>Find Properties by Category
                </h2>
                <p class="text-medium-emphasis mt-2">Find your next favourite home.</p>
            </div>
            <v-row>
                <v-col cols="12" sm="6" md="3">
                    <v-card hover color="primary" rounded="xl" elevation="6" class="h-100 d-flex flex-column">
                        <v-img src="/Images3/carousel7.jpg" cover height="200"></v-img>
                        <v-card-title class="font-weight-bold"><v-icon class="mr-2">mdi-office-building-outline</v-icon>Apartments</v-card-title>
                        <v-card-text>See it, Own it.</v-card-text>
                    </v-card>
                </v-col>

                <v-col cols="12" sm="6" md="3">
                    <v-card hover color="primary" rounded="xl" elevation="6" class="h-100 d-flex flex-column">
                        <v-img src="/Images3/carousel5.jpg" cover height="200"></v-img>
                        <v-card-title class="font-weight-bold"><v-icon class="mr-2">mdi-terrain</v-icon>Land</v-card-title>
                        <v-card-text>A promising piece of land in a developing area.</v-card-text>
                    </v-card>
                </v-col>

                <v-col cols="12" sm="6" md="3">
                    <v-card hover color="primary" rounded="xl" elevation="6" class="h-100 d-flex flex-column">
                        <v-img src="/Images3/carousel8.jpg" cover height="200"></v-img>
                        <v-card-title class="font-weight-bold"><v-icon class="mr-2">mdi-home-outline</v-icon>Houses</v-card-title>
                        <v-card-text>A place you can call home.</v-card-text>
                    </v-card>
                </v-col>

                <v-col cols="12" sm="6" md="3">
                    <v-card hover color="primary" rounded="xl" elevation="6" class="h-100 d-flex flex-column">
                        <v-img src="/Images2/carousel 4.jpg" cover height="200"></v-img>
                        <v-card-title class="font-weight-bold"><v-icon class="mr-2">mdi-home-city</v-icon>Estates</v-card-title>
                        <v-card-text>Your future awaits.</v-card-text>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>

        <!-- Footer -->
        <v-container max-width="100%" class="mt-6 footer-beige">
            <v-row>
                <v-col cols="12" md="4">
                    <v-card height="300px" color="transparent" flat>
                        <v-card-title class="font-weight-bold">
                            <v-icon class="mr-2">mdi-email-newsletter</v-icon>Subscribe to our mailing list
                        </v-card-title>
                        <v-card-text>See it. Love it. Buy it. Your new Home awaits.</v-card-text>

                        <div class="text-center mb-4">
                            <p>Follow us on:</p>
                            <v-btn
                                v-for="s in socials"
                                :key="s.icon"
                                :icon="s.icon"
                                :href="s.url"
                                :aria-label="s.label"
                                target="_blank"
                                rel="noopener"
                                variant="text"
                                size="large"
                                class="mx-1"
                            />
                        </div>
                    </v-card>
                </v-col>

                <v-col cols="12" md="4">
                    <v-card height="300px" color="transparent" flat>
                        <v-card-title class="font-weight-bold">
                            <v-icon class="mr-2">mdi-card-account-phone-outline</v-icon>Contact Information
                        </v-card-title>
                        <v-card-text>
                            <p class="mb-3"><v-icon class="mr-2">mdi-domain</v-icon>HavenFinds Properties</p>
                            <p class="mb-3"><v-icon class="mr-2">mdi-map-marker-outline</v-icon>132, Main Street, Nairobi</p>
                            <p class="mb-3"><v-icon class="mr-2">mdi-phone-outline</v-icon>+254 713 258 9213</p>
                            <p><v-icon class="mr-2">mdi-email-outline</v-icon>info@havenFinds.com</p>
                        </v-card-text>
                    </v-card>
                </v-col>

                <v-col cols="12" md="4">
                    <v-card height="300px" color="transparent" flat>
                        <v-card-title class="font-weight-bold">
                            <v-icon class="mr-2">mdi-link-variant</v-icon>Quick Links
                        </v-card-title>
                        <v-btn
                            v-for="link in quickLinks"
                            :key="link.text"
                            :to="link.to"
                            :prepend-icon="link.icon"
                            variant="text"
                            block
                            size="large"
                            class="justify-start text-none text-h6 font-weight-regular"
                        >
                            {{ link.text }}
                        </v-btn>
                    </v-card>
                </v-col>
            </v-row>
            <v-divider class="mb-4"></v-divider>
            <p class="text-center pb-4 mb-0"><v-icon size="small" class="mr-1">mdi-copyright</v-icon>HavenFinds properties. All rights reserved.</p>
        </v-container>
    </v-container>
</template>

<style scoped>
/* Beige footer with dark brown text so it stays readable */
.footer-beige {
    background-color: #f5f0e1;
    color: #3e2723;
}
.footer-beige :deep(.v-card),
.footer-beige :deep(.v-btn),
.footer-beige :deep(.v-card-title),
.footer-beige :deep(.v-card-text) {
    color: #3e2723;
}
</style>