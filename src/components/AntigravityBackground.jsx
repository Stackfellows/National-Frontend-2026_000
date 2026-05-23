import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const AntigravityBackground = ({ particleColor }) => {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    const options = useMemo(
        () => ({
            fpsLimit: 120,
            interactivity: {
                events: {
                    onClick: {
                        enable: true,
                        mode: "push",
                    },
                    onHover: {
                        enable: true,
                        mode: "attract", // Pull towards mouse
                    },
                },
                modes: {
                    push: {
                        quantity: 4,
                    },
                    attract: {
                        distance: 300,
                        duration: 2,
                        speed: 5
                    }
                },
            },
            particles: {
                color: {
                    value: "#ffffff",
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    outModes: {
                        default: "out"
                    },
                    drift: { min: -1, max: 1 },
                    spin: {
                        enable: true,
                        acceleration: 1,
                        position: { x: 50, y: 50 } // Spin around center
                    }
                },
                number: {
                    density: {
                        enable: true,
                        area: 800,
                    },
                    value: 120,
                },
                opacity: {
                    value: { min: 0.1, max: 0.6 },
                    animation: {
                        enable: true,
                        speed: 3,
                        sync: false
                    }
                },
                shape: {
                    type: "circle",
                },
                size: {
                    value: { min: 1, max: 4 },
                },
                wobble: {
                    enable: true,
                    distance: 10,
                    speed: 10
                },
                links: {
                    enable: false
                }
            },
            detectRetina: true,
            fullScreen: {
                enable: false,
                zIndex: 0
            }
        }),
        [],
    );

    if (init) {
        return (
            <Particles
                id="tsparticles"
                options={options}
                style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    top: 0,
                    left: 0,
                    zIndex: 0,
                }}
            />
        );
    }

    return null;
};

export default AntigravityBackground;
