
import sample_img_1 from './sample_img_1.png'
import sample_img_2 from './sample_img_2.png'

export const assets = {
  logo: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%3E%3Crect%20width%3D%2724%27%20height%3D%2724%27%20rx%3D%276%27%20fill%3D%27%230a7cff%27/%3E%3Ccircle%20cx%3D%2711%27%20cy%3D%2713%27%20r%3D%274%27%20fill%3D%27none%27%20stroke%3D%27white%27%20stroke-width%3D%272.6%27/%3E%3Ccircle%20cx%3D%2717.5%27%20cy%3D%276.5%27%20r%3D%271.8%27%20fill%3D%27white%27/%3E%3C/svg%3E",
  sample_img_1,
  sample_img_2,
}

export const stepsData = [
  {
    icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%3E%3Cpath%20d%3D%27M2%2012s4-7%2010-7%2010%207%2010%207-4%207-10%207S2%2012%202%2012z%27%20fill%3D%27none%27%20stroke%3D%27%231e1b4b%27%20stroke-width%3D%272%27%20stroke-linecap%3D%27round%27/%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%273%27%20fill%3D%27%231e1b4b%27/%3E%3C/svg%3E",
    title: 'Describe Your Vision',
    description: 'Type a phrase, sentence, or paragraph that describes the image you want to create.',
  },
  {
    icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%3E%3Cpath%20d%3D%27M4%2020%2015%209M17%203v4M15%205h4M7%204v3M20%2011v3%27%20fill%3D%27none%27%20stroke%3D%27%231e1b4b%27%20stroke-width%3D%272%27%20stroke-linecap%3D%27round%27/%3E%3C/svg%3E",
    title: 'Watch the Magic',
    description: 'Our AI-powered engine will transform your text into a high-quality, unique image in seconds.',
  },
  {
    icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%3E%3Cpath%20d%3D%27M12%204v11m-5-5%205%205%205-5M4%2017v3h16v-3%27%20fill%3D%27none%27%20stroke%3D%27%231e1b4b%27%20stroke-width%3D%272%27%20stroke-linecap%3D%27round%27/%3E%3C/svg%3E",
    title: 'Download & Share',
    description: 'Instantly download your creation or share it with the world directly from our platform.',
  },
]

// Sample reviews (placeholder text)
export const testimonialsData = [
  { name: 'Sara A.', role: 'Designer', text: 'I get quick visual ideas from one line of text.' },
  { name: 'Bilal K.', role: 'Student', text: 'Very handy for presentation artwork.' },
  { name: 'Hina M.', role: 'Blogger', text: 'Simple to use and easy to download.' },
]

export const plans = [
  { id: 'Basic', price: 10, credits: 100, desc: 'Best for personal use.' },
  { id: 'Advanced', price: 50, credits: 500, desc: 'Best for business use.' },
  { id: 'Business', price: 250, credits: 5000, desc: 'Best for enterprise use.' },
]
