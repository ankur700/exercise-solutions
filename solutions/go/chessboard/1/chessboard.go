package chessboard
// import "fmt"
// Declare a type named File which stores if a square is occupied by a piece - this will be a slice of bools
type File []bool

// Declare a type named Chessboard which contains a map of eight Files, accessed with keys from "A" to "H"
type Chessboard map[string]File
// CountInFile returns how many squares are occupied in the chessboard,
// within the given file.
func CountInFile(cb Chessboard, file string) int {
    count := 0
    for _, x := range cb[file] {
        if x {count++}
    }
    return count
}

// CountInRank returns how many squares are occupied in the chessboard,
// within the given rank.
func CountInRank(cb Chessboard, rank int) int {
	count := 0
    files := []string{"A", "B", "C", "D", "E", "F", "G", "H"}
    if rank >= 1 && rank <= 8 {
        for _, file := range files {
            for i, x := range cb[file] {
				if i+1 == rank && x { count++ }
            }
        }
    }
	return count
}

// CountAll should count how many squares are present in the chessboard.
func CountAll(cb Chessboard) int {
    rows := len(cb)
    columns := len(cb["A"])
    return rows * columns
}

// CountOccupied returns how many squares are occupied in the chessboard.
func CountOccupied(cb Chessboard) int {
	count := 0
    files := []string{"A", "B", "C", "D", "E", "F", "G", "H"}
   for _, file := range files {
      	count += CountInFile(cb, file)
   }
	return count
}
