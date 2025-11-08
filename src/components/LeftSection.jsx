function LeftSection() {
  return (
    <div className="order-2 lg:order-1 relative py-8 lg:py-12">
      <div className="max-w-lg mx-auto lg:mx-0">
        <div className="text-base sm:text-lg lg:text-xl text-gray-800 leading-relaxed">
          <p className="mb-4">Whether you have an idea, a question, or simply want</p>
          <p className="mb-4 relative inline-block pr-4">
            to explore how V can work, we're just a
            {/* Decorative Icons Overlay */}
            <span className="absolute -top-4 left-0 flex space-x-2 pointer-events-none z-10">
              <span className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-400 rounded-full flex items-center justify-center text-white text-base sm:text-lg shadow-lg animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}>
                💭
              </span>
              <span className="w-10 h-10 sm:w-12 sm:h-12 bg-green-400 rounded-full flex items-center justify-center text-white text-base sm:text-lg shadow-lg animate-bounce" style={{ animationDelay: '0.3s', animationDuration: '3s' }}>
                🧠
              </span>
              <span className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-400 rounded-full flex items-center justify-center text-white text-lg sm:text-xl shadow-lg animate-bounce" style={{ animationDelay: '0.6s', animationDuration: '3s' }}>
                🤔
              </span>
            </span>
          </p>
          <p className="mb-4 mt-16 sm:mt-20">message away.</p>
          <p className="mb-4">Let's catch up over coffee.</p>
          <p className="font-semibold text-gray-900 mt-6 text-lg sm:text-xl lg:text-2xl">
            Great stories always begin with a good conversation
          </p>
        </div>
      </div>
    </div>
  )
}

export default LeftSection

