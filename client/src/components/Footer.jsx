import React from 'react'
import { assets, footer_data } from '../assets/assets'

const Footer = () => {
  // Social media links
  const socialLinks = [
    { name: 'Instagram', icon: assets.twitter_icon, url: 'https://instagram.com' },
    { name: 'Twitter', icon: assets.twitter_icon, url: 'https://twitter.com' },
    { name: 'Facebook', icon: assets.facebook_icon, url: 'https://facebook.com' },
    { name: 'YouTube', icon: assets.twitter_icon, url: 'https://youtube.com' },
  ]

  return (
    <>
      <div className='px-6 md:px-16 lg:px-24 xl:px-32 bg-primary/3'>
        
        <div className='flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500'>
          
          <div>
            <img src={assets.logo} alt='logo' className='w-32 sm:w-44' />
            <p className='max-w-410px mt-6'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum unde quaerat eveniet cumque accusamus atque qui error quo enim fugiat?
            </p>
          </div>

          <div className='flex flex-wrap justify-between w-full md:w-[45%] gap-5'>
            {footer_data.slice(0, 2).map((section, index) => (
              <div key={index}>
                <h3 className='font-semibold text-base text-gray-900 md:mb-5 mb-2'>
                  {section.title}
                </h3>

                <ul className='text-sm space-y-1'>
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className='hover:underline transition'>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Social Media Section */}
            <div>
              <h3 className='font-semibold text-base text-gray-900 md:mb-5 mb-2'>
                Follow Us
              </h3>

              <div className='flex gap-4 mt-3'>
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className='hover:scale-110 transition-transform'
                    title={social.name}
                  >
                    <img 
                      src={social.icon} 
                      alt={social.name} 
                      className='w-6 h-6 opacity-70 hover:opacity-100 transition'
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      <p className='py-4 text-center text-sm md:text-base text-gray-500/80'>
        Copyright 2026 © QuickBlog GreatStack - All Right Reserved.
      </p>
    </>
  )
}

export default Footer
