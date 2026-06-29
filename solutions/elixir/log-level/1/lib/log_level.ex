defmodule LogLevel do
  def to_label(level, legacy?) do
    cond do
      level === 0 && not legacy? -> :trace
      level === 0 && legacy? -> :unknown
      level === 1 && legacy? -> :debug
      level === 1 && not legacy? -> :debug
      level === 2 && legacy? -> :info
      level === 2 && not legacy? -> :info
      level === 3 && legacy? -> :warning
      level === 3 && not legacy? -> :warning
      level === 4 && legacy? -> :error
      level === 4 && not legacy? -> :error
      level === 5 && not legacy?-> :fatal
      level === 5 && legacy?-> :unknown
      true -> :unknown
    end
  end

  def alert_recipient(level, legacy?) do
    cond do
      to_label(level, legacy?) === :error -> :ops
      to_label(level, legacy?) === :fatal -> :ops
      (to_label(level, legacy?) === :unknown) && legacy? -> :dev1
      to_label(level, legacy?) === :unknown -> :dev2
      true -> false
    end
  end
end
