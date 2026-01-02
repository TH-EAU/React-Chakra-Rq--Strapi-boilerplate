import {
    createSystem,
    defaultConfig,
    defineConfig,
} from "@chakra-ui/react"


const config = defineConfig({
    theme: {
        tokens: {
            colors: {
                brand: {
                    500: { value: "#FE5E0E" }, // Couleur principale
                },
                lightTone: { value: "#E9E9E9" },
                darkTone: { value: "#2A2A2A" }
            },
        },
    },
})

export const system = createSystem(defaultConfig, config)