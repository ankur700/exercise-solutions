defmodule Rules do
  def eat_ghost?(power_pellet_active, touching_ghost) do
    if power_pellet_active and touching_ghost, do: true, else: false
  end

  def score?(touching_power_pellet, touching_dot) do
    if touching_power_pellet or touching_dot, do: true, else: false
  end

  def lose?(power_pellet_active, touching_ghost) do
    if not power_pellet_active and touching_ghost, do: true, else: false
  end

  def win?(has_eaten_all_dots, power_pellet_active, touching_ghost) do
      true_false_false = has_eaten_all_dots and not power_pellet_active and not touching_ghost 
      true_true_true = has_eaten_all_dots and power_pellet_active and touching_ghost
      ture_false_true = has_eaten_all_dots and not power_pellet_active and touching_ghost
     if((true_true_true || true_false_false), do: true, else: false)
  end
end
