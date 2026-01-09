import React from 'react'

'use client'


const About = () => {
    return (
        <section className="min-h-screen p-8">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-bold mb-6">About Me</h1>
                <div className="grid gap-6">
                    {/* Add your about content here */}
                    <p className="text-lg">
                        Welcome to my about page. This is where you can share your story,
                        experience, and background.
                    </p>
                </div>
            </div>
        </section>
    )
}

export default About