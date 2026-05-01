require_relative 'lib/math/calculators/calculator'

class CalculationRunner
  def initialize
    @calculator = Math::Calculators::Calculator.new
  end

  def run
    a = 10
    b = 5

    puts "#{a} + #{b} = #{@calculator.add(a, b)}"
    puts "#{a} - #{b} = #{@calculator.subtract(a, b)}"
    puts "#{a} * #{b} = #{@calculator.multiply(a, b)}"
    puts "#{a} / #{b} = #{@calculator.divide(a, b)}"
  end
end

runner = CalculationRunner.new
runner.run
