import React from 'react';
import Title from '../components/Title'
import { assets } from '../assets/assets';
import NewslettersBox from '../components/NewslettersBox'
const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
<Title text1={"ABOUT"} text2={"US"}/>
      </div>
      
      <div className='my-10 flex flex-col md:flex-row gap-16'>
<img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
<div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
<p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsum illo velit repudiandae sit, necessitatibus, asperiores ipsa eos a
  ut molestiae rem, excepturi sint in facilis non fugiat! Esse magni dolor deserunt.</p>
<p>For a clothing store aimed at demanding customers, consider taglines like "Elevated Style, Impeccable Fit," "Fashion Defined: Your Style, Our Expertise," or "Curated for Confidence, Crafted for Distinction." These emphasize quality, personalization, and the ability to make a statement. 
</p>
<b>Our Mission</b>
<p>mission is Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus nihil ad dolorem sed tempore, amet et vero tenetur voluptates expedita, commodi laboriosam soluta tempora, fugit ipsum. Explicabo voluptatibus et natus!
Iure commodi architecto autem provident soluta laborum repellat itaque quibusdam cum. Voluptatem harum quasi neque repellat libero tempora reprehenderit alias assumenda blanditiis, consequatur eaque iure modi. Consectetur nesciunt quia hic.</p>
      </div>
      </div>

      <div className='text-xl py-4'>
<Title text1={"WHY"} text2={'CHOOSE US'}/>
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
<div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
<b>Quality Assurance:</b>
<p className='text-gray-600'>Quality ipsum dolor sit amet consectetur adipisicing elit. Est molestias, sit obcaecati animi ipsum corporis inventore. Quisquam laborum doloremque architecto
   facere tenetur eaque, aut laboriosam voluptatem, qui vel ullam quaerat.</p>
</div>
<div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
<b>Convenience:</b>
<p className='text-gray-600'>Clothes is famous sit amet consectetur adipisicing elit. Est molestias, sit obcaecati animi ipsum corporis inventore. Quisquam laborum doloremque architecto
   facere tenetur eaque, aut laboriosam voluptatem, qui vel ullam quaerat.</p>
</div>
<div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
<b>Exceptional Customer Service:</b>
<p className='text-gray-600'>Our Mission ipsum dolor sit amet consectetur adipisicing elit. Cumque pariatur aspernatur provident! Esse culpa nulla fugiat cupiditate facilis cum, provident ducimus, nesciunt voluptas porro, voluptatum earum minima deleniti doloribus repudiandae!</p>
</div>
      </div>
      
      <NewslettersBox/>
    </div>
  );
}

export default About;
