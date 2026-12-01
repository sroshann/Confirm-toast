import React from 'react'
import { motion } from 'framer-motion'

/**
 * @param {string} description - It contains what should be displayed on the box
 * @param { function execution(params) { } } - It is the function which should be executed on confirming
 * @param { string } params - It contains the parametes for execution function
 * @param { function final() {} } - It is function which should execute after whole the pop up operation
                                    like closing the pop up which ever the option chooses
 */
export function Confirm({ description, execution, params, final }) {
    const confirm = () => {
        execution( params )
        final( false )
    }
    const cancel = () => final( false )
    return (
        <section className="absolute top-5 flex justify-center w-full h-fit z-10">
            <motion.div
                className="max-w-[40%] w-fit h-fit bg-[#252525] text-white flex flex-col gap-y-[7px] justify-center items-center rounded-[10px] py-[13px] px-0 shadow-[0px_4px_26.5px_rgba(0,0,0,0.25)]"
                initial={{ y : -50, opacity : 0 }}
                animate={{ y : 0, opacity : 1 }}
                exit={{ y : -50, opacity : 0 }}
                transition={{ duration : 0.4 }}
            >
                <p className="m-0 text-center max-w-[73%] text-[0.85rem] leading-[1.3]">{ description }</p>
                <div className="flex gap-x-2">
                    <button onClick={ confirm } className="border-0 w-20 h-[30px] rounded-[5px] cursor-pointer text-white text-[12.5px] bg-[red]">Confirm</button>
                    <button onClick={ cancel } className="border-0 w-20 h-[30px] rounded-[5px] cursor-pointer text-white text-[12.5px] bg-[#016BF8]">Cancel</button>
                </div>
            </motion.div>
        </section>
    )
}