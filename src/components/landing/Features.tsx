import React from 'react'

const Features = () => {
    return (
        <section
            id="features"
            className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-transparent to-neutral-950"
        >
            <div className="container mx-auto px-4 py-20">
                <h2 className="text-4xl md:text-6xl font-bold text-center mb-16">
                    Features
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-6 rounded-lg bg-neutral-900/50 backdrop-blur-sm border border-neutral-800">
                        <h3 className="text-2xl font-semibold mb-4">
                            Feature 1
                        </h3>
                        <p className="text-neutral-400">
                            Amazing feature description here
                        </p>
                    </div>
                    <div className="p-6 rounded-lg bg-neutral-900/50 backdrop-blur-sm border border-neutral-800">
                        <h3 className="text-2xl font-semibold mb-4">
                            Feature 2
                        </h3>
                        <p className="text-neutral-400">
                            Another great feature
                        </p>
                    </div>
                    <div className="p-6 rounded-lg bg-neutral-900/50 backdrop-blur-sm border border-neutral-800">
                        <h3 className="text-2xl font-semibold mb-4">
                            Feature 3
                        </h3>
                        <p className="text-neutral-400">
                            One more awesome feature
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Features
