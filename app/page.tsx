'use client'

import { useDetector } from '@/hooks/use-detector'

import Dropzone from '@/components/dropzone'
import { Progress } from '@/components/ui/progress'

import { Check } from 'lucide-react'

export default function Home() {
  const detector = useDetector()

  return (
    <section className='py-10'>
      <div className='container max-w-3xl'>
        <div className='flex items-end'>
          <div className='flex-1'>
            <h1 className='text-3xl font-bold'>Object Detection</h1>
            <h2 className=' text-gray-500'>With Hugging Face transformers</h2>
          </div>

          <div className='flex-1'>
            {detector.ready !== null && detector.ready ? (
              <div className='flex justify-end gap-2 text-emerald-600'>
                <p>Transformer Ready</p>
                <Check />
              </div>
            ) : (
              <div className='text-end'>
                <p>Transformer status</p>
                <Progress value={detector.progress} />
              </div>
            )}
          </div>
        </div>

        <Dropzone
          status={detector.status}
          setStatus={detector.setStatus}
          detector={detector.start}
          result={detector.result}
          setResult={detector.setResult}
          className='mt-10 rounded-lg border-2 border-dashed p-20'
        />
      </div>
    </section>
  )
}
