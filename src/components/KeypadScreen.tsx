'use client'
import React, { useState } from 'react'

interface KeypadScreenProps {
    gateEnabled: boolean;
    onSuccess: () => void;
    onOpenSettings: () => void;
}
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0','⌫'];

export default function KeypadScreen({
    gateEnabled,
    onSuccess,
    onOpenSettings,
}: KeypadScreenProps){
    const [code, setCode] = useState('');
    const [error, setError] = useState('');

    function handleKeyPress(key: string) {
        if(key ==='clear'){
            setCode('');
            setError('');
            return;
        }
        if (key === "⌫") {
            setCode((prev) => prev.slice(0,-1));
            setError('');
            return;
        }

        if (code.length >= 4) return;

        const nextcode = code + key;
        setError('');

        if (nextcode.length === 4){
            if (nextcode === "1040"){
                setCode('');
                onSuccess();
            } else {
                setCode('');
                setError('Incorrect passcode. Enter 1040 to continue.');
            }
            return;
        }
        setCode(nextcode);
    }
    return (
        <div className='space-y-6 py-2'>
            <div className='text-center space-y-2'>
                <p className='text-xs text-[#F8FAFC]/50'>
                    Enter <span className='font-semibold text-[#F59E0B]'>1040 </span>
                    to unlock
                </p>
                <p>
                    {gateEnabled
                       ?'Prayer Gate is ON - 1040 will open your prayer'
                       :'Prayer Gate is OFF - 1040 will unlock directly'}
                </p>

                {/* 4-Digit Indicator */}
                <div className='flex justify-center gap-3 pt-3'>
                    {[0, 1, 2, 3].map((index) => {
                        const digit = code[index];
                        return (
                            <div
                               key={index}
                               className={`flex h-12  w-11 items-center justify-center
                                rounded-xl border text-lg font-mono font-semibold transition-colors ${
                                digit
                                  ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]'
                                  : 'border-[#F8FAFC]/20 text-[#F8FAFC]/30'
                               }`}>
                                {digit ?? '.'}
                            </div>
                        );
                    })}
                </div>

                {error && (
                    <p className='pt-1 text-xs text-[#F59E0B]'>{error}</p>
                )}
            </div>
            {/* Numeric Keypad Grid */}
            <div className='mx-auto grid max-w-[260px] grid-cols-3 gap-3'>
                {KEYS.map((key) => {
                    const isAction = key === 'clear' || key ==='⌫';
                    return (
                        <button 
                            key={key}
                            type='button'
                            onClick={() => handleKeyPress(key)}
                            className={`flex h-16 items-center justify-center rounded-2xl
                                border transition-colors active:scale-95 ${
                                isAction
                                    ? 'border-[#F8FAFC]/10 text-xs font-medium text-[#F8FAFC]/70 hover:border-[#F8FAFC]/30'
                                    : 'border-[#F8FAFC]/20 text-xl font-semibold text-[#F8FAFC] hover:border-[#F59E0B] hover:text-[#F59E0B]'
                            }`}>
                            {key}
                        </button>
                    );
                })}
            </div>
            <div className='pt-2 text-center'>
                <button
                    type='button'
                    onClick={onOpenSettings}
                    className='text-xs text-[#F8FAFC]/60 underline-offset-4
                    hover:text-[#F59E0B] hover:underline'>
                    ← Back to Settings
                </button>
            </div>
        </div>
    )
}


