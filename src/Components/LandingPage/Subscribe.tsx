import React from 'react'
import { TextInput,Button } from '@mantine/core'

const Subscribe = () => {
  return (
    <div className='mt-20  flex items-center justify-around bg-mine-shaft-900 mx-20 py-3 rounded-xl'>
        
            <div className='text-3xl w-2/5 font-semibold text-mine-shaft-100 text-center'>
                    Never wants to miss Any<span className='text-bright-sun-400'> Job News ?</span>
            </div>
            <div className='flex gap-4 bg-mine-shaft-700 px-3 py-2 items-center rounded-xl'>
                <TextInput className='[&_input]:text-mine-shaft-100 font-semibold'
                    variant="unstyled"
                    placeholder="your@email.com"
                    size='xl'
                />
                <Button className='rounded-lg hover:bright-sun.4' size='lg' variant="filled" color='bright-sun.4'>SUBSCRIBE</Button>
            </div>
        
    </div>
  )
}

export default Subscribe