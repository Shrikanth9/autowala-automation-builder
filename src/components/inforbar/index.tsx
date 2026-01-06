import { Book, Headphones, Search } from 'lucide-react'
import { 
    Tooltip,
    TooltipProvider,
    TooltipTrigger,
    TooltipContent
 } from '../ui/tooltip'
import { Input } from '../ui/input'

const InfoBar = () => {
  return (
     <div className="flex justify-end gap-6 items-center p-4 w-full dark:bg-black">
       <span className='flex items-center gap-2 bg-muted px-4 rounded-full'>
         <Search />
        <Input
          placeholder='Search' 
          className="border-none bg-transparent" />
       </span>
       <TooltipProvider>
            <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <button className="p-1">
                    <Headphones />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                    Customer Support
                </TooltipContent>
            </Tooltip>
            <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <button className="p-1">
                    <Book />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                    Guide
                </TooltipContent>
            </Tooltip>
       </TooltipProvider>
     </div>
  )
}

export default InfoBar
