export default function JournalPage() {
  return (
    <div className="min-h-screen bg-black text-zinc-300 p-8 font-serif">
      <div className="max-w-2xl mx-auto border-l border-zinc-800 pl-8 py-10">
        <h1 className="text-sm uppercase tracking-widest text-zinc-500 mb-10">Entry #01 - The Beginning</h1>
        <p className="text-xl leading-relaxed mb-6 italic">
          "I wanted a place where the noise stops. If you're reading this, you found the key."
        </p>
        
        {/* The Vent Section */}
        <div className="mt-20 pt-10 border-t border-zinc-900">
          <h2 className="text-white text-lg mb-4">Leave your thoughts here...</h2>
          <p className="text-sm text-zinc-500 mb-6">This is your safe space. Vent, scream, or just say hello. It stays between us.</p>
          
          <textarea 
            className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-md text-white focus:outline-none focus:border-zinc-500 min-h-[200px] transition-all"
            placeholder="Type as much as you need..."
          />
          
          <button className="mt-4 px-6 py-2 bg-white text-black text-sm font-bold rounded-sm hover:bg-zinc-200 transition-colors">
            SEND TO THE VAULT
          </button>
        </div>

        <a href="/" className="mt-20 inline-block text-xs hover:text-white transition-colors">
          ← Back to the Vault
        </a>
      </div>
    </div>
  );
}