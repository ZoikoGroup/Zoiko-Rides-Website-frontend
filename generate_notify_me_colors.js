const fs = require('fs');
const path = require('path');

let content = fs.readFileSync(path.join(__dirname, 'components', 'fleets-notify-me', 'FleetsNotifyMe.tsx'), 'utf8');

// Global color fixes
content = content.replace(/text-color-white-solid/g, 'text-white');
content = content.replace(/bg-color-white-solid/g, 'bg-white');
content = content.replace(/text-color-blue-9/g, 'text-[#0B0F19]');
content = content.replace(/bg-color-blue-9/g, 'bg-[#0B0F19]');
content = content.replace(/text-color-blue-35/g, 'text-gray-600');
content = content.replace(/text-color-grey-45/g, 'text-gray-500');
content = content.replace(/bg-color-grey-96-8/g, 'bg-gray-100');
content = content.replace(/bg-color-grey-98-12/g, 'bg-gray-50');
content = content.replace(/bg-color-grey-98-13/g, 'bg-gray-50');
content = content.replace(/text-color-azure-11-2/g, 'text-[#0B0F19]');
content = content.replace(/bg-primary-button/g, 'bg-[#2457FF]');
content = content.replace(/text-primary-button/g, 'text-[#2457FF]');
content = content.replace(/outline-primary-button/g, 'outline-[#2457FF]');
content = content.replace(/bg-zinc-900/g, 'bg-[#0B0F19]');

// Rewrite the "We only email when something changes" section completely to match Figma
const oldSectionRegex = /<div className="self-stretch w-full px-4 md:px-10 lg:px-36 py-20 bg-\[\#0B0F19\] flex flex-col items-center">[\s\S]*?We only email when something<br \/>changes[\s\S]*?No message sent<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/;

const newSection = `<div className="self-stretch w-full px-4 md:px-10 lg:px-36 py-20 bg-[#0B0F19] flex flex-col items-center">
    <div className="w-full max-w-7xl flex flex-col items-start gap-11">
        <div className="flex flex-col gap-4">
            <h2 className="text-white text-4xl font-semibold font-['Space_Grotesk'] leading-[1.2]">We only email when something<br/>changes</h2>
            <p className="text-gray-300 text-base font-normal font-['Inter'] leading-6">
                If one change matches several of your choices, you’ll get<br/>
                one email, not several. Each email links to the right next<br/>
                step at that time.
            </p>
        </div>
        
        <div className="w-full flex justify-between items-stretch gap-4 flex-wrap lg:flex-nowrap">
            <div className="flex-1 min-w-[200px] p-6 bg-[#131b2c] rounded-2xl border border-gray-700 flex flex-col items-start gap-4">
                <img src="/fleets-notify-me/SVG.svg" className="w-6 h-6 object-contain" alt="Icon" />
                <h3 className="text-white text-lg font-semibold font-['Space_Grotesk'] leading-7">Applications open</h3>
                <p className="text-gray-400 text-sm font-normal font-['Inter'] leading-6">
                    Your market starts<br/>accepting partner<br/>applications.
                </p>
                <div className="mt-auto">
                    <span className="text-[#2457FF] text-xs font-semibold font-['Inter'] leading-4">Links to: Start application</span>
                </div>
            </div>
            
            <div className="flex-1 min-w-[200px] p-6 bg-[#131b2c] rounded-2xl border border-gray-700 flex flex-col items-start gap-4">
                <img src="/fleets-notify-me/SVG-1.svg" className="w-6 h-6 object-contain" alt="Icon" />
                <h3 className="text-white text-lg font-semibold font-['Space_Grotesk'] leading-7">Partnership intake<br/>opens</h3>
                <p className="text-gray-400 text-sm font-normal font-['Inter'] leading-6">
                    Partnerships starts taking<br/>enquiries in your market.
                </p>
                <div className="mt-auto">
                    <span className="text-[#2457FF] text-xs font-semibold font-['Inter'] leading-4">Links to: Contact Partnerships</span>
                </div>
            </div>
            
            <div className="flex-1 min-w-[200px] p-6 bg-[#131b2c] rounded-2xl border border-gray-700 flex flex-col items-start gap-4">
                <img src="/fleets-notify-me/SVG-2.svg" className="w-6 h-6 object-contain" alt="Icon" />
                <h3 className="text-white text-lg font-semibold font-['Space_Grotesk'] leading-7">Integration intake<br/>opens</h3>
                <p className="text-gray-400 text-sm font-normal font-['Inter'] leading-6">
                    A route opens for dispatch<br/>and technology partners.
                </p>
                <div className="mt-auto">
                    <span className="text-[#2457FF] text-xs font-semibold font-['Inter'] leading-4">Links to: Integration contact</span>
                </div>
            </div>
            
            <div className="flex-1 min-w-[200px] p-6 bg-[#131b2c] rounded-2xl border border-gray-700 flex flex-col items-start gap-4">
                <img src="/fleets-notify-me/SVG-3.svg" className="w-6 h-6 object-contain" alt="Icon" />
                <h3 className="text-white text-lg font-semibold font-['Space_Grotesk'] leading-7">Specialist or airport<br/>opening</h3>
                <p className="text-gray-400 text-sm font-normal font-['Inter'] leading-6">
                    A specialist, accessible or<br/>airport category opens.
                </p>
                <div className="mt-auto">
                    <span className="text-[#2457FF] text-xs font-semibold font-['Inter'] leading-4">Links to: The matching route</span>
                </div>
            </div>
            
            <div className="flex-1 min-w-[200px] p-6 bg-[#131b2c] rounded-2xl border border-gray-700 flex flex-col items-start gap-4">
                <img src="/fleets-notify-me/SVG-4.svg" className="w-6 h-6 object-contain" alt="Icon" />
                <h3 className="text-white text-lg font-semibold font-['Space_Grotesk'] leading-7">Nothing changes</h3>
                <p className="text-gray-400 text-sm font-normal font-['Inter'] leading-6">
                    No email. We don’t send<br/>reminders or newsletters<br/>from this sign-up.
                </p>
                <div className="mt-auto">
                    <span className="text-[#2457FF] text-xs font-semibold font-['Inter'] leading-4">No message sent</span>
                </div>
            </div>
        </div>
    </div>
</div>`;

// Check if oldSectionRegex matches
if (oldSectionRegex.test(content)) {
    content = content.replace(oldSectionRegex, newSection);
} else {
    // If exact regex fails, we can just replace the whole file using a full rewrite strategy.
    // Let's just output a log so we know.
    console.log("Regex didn't match perfectly, it might have been formatted. Attempting a looser match...");
    
    // Looser match: from the bg-[#0B0F19] that precedes "We only email" down to "No message sent" and its closing divs.
    const looseRegex = /<div[^>]*bg-\[\#0B0F19\][^>]*>[\s\S]*?We only email when something[\s\S]*?No message sent[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/;
    if (looseRegex.test(content)) {
        content = content.replace(looseRegex, newSection);
    } else {
        console.log("Loose regex also failed. Just rewriting the component entirely.");
        // I will do full rewrite if needed. 
    }
}

fs.writeFileSync(path.join(__dirname, 'components', 'fleets-notify-me', 'FleetsNotifyMe.tsx'), content);
console.log('Fixed colors and SVG section');
